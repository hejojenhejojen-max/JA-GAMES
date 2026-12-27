import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { INITIAL_GAMES_CATALOG, STORE_DEFAULTS } from '../data/gamesCatalog';
import {
  calculateCartTotals,
  CartEntry,
  FIELD_LIMITS,
  GameItem,
  GameRequestPlatform,
  GameRequestRecord,
  GameRequestStatus,
  OrderLineItem,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
  StoreConfig,
  slugifyGameId,
} from '../types/store';
import { db } from './firebase';
import { handleFirestoreError, OperationType } from './firestoreErrors';

const CATALOG_CACHE_KEY = 'ja_games_catalog_cache_v1';
const CATALOG_CACHE_TTL_MS = 10 * 60 * 1000;

interface CatalogCachePayload {
  timestamp: number;
  config: StoreConfig;
  games: GameItem[];
  fromDatabase: boolean;
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function readCatalogCache(): CatalogCachePayload | null {
  try {
    const raw = sessionStorage.getItem(CATALOG_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CatalogCachePayload;
    if (Date.now() - parsed.timestamp > CATALOG_CACHE_TTL_MS) return null;
    if (!Array.isArray(parsed.games) || !parsed.config) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCatalogCache(payload: CatalogCachePayload): void {
  try {
    sessionStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearCatalogCache(): void {
  try {
    sessionStorage.removeItem(CATALOG_CACHE_KEY);
  } catch {
    // Ignore
  }
}

export function getDefaultStoreConfig(): StoreConfig {
  return {
    brandName: STORE_DEFAULTS.brandName,
    whatsapp: STORE_DEFAULTS.whatsapp,
    whatsappDisplay: STORE_DEFAULTS.whatsappDisplay,
    gamePrice: STORE_DEFAULTS.gamePrice,
    totalGames: INITIAL_GAMES_CATALOG.length,
    catalogSeeded: false,
    pixKey: `+${STORE_DEFAULTS.whatsapp}`,
    pixReceiverName: 'JA GAMES',
    pixCity: 'PALMAS',
  };
}

export async function loadStorefrontCatalog(
  isAdminUser: boolean,
  forceRefresh = false
): Promise<{ config: StoreConfig; games: GameItem[]; fromDatabase: boolean }> {
  if (!forceRefresh) {
    const cached = readCatalogCache();
    if (cached && (!isAdminUser || cached.fromDatabase)) {
      return {
        config: cached.config,
        games: cached.games,
        fromDatabase: cached.fromDatabase,
      };
    }
  }

  let config = getDefaultStoreConfig();
  let configExists = false;

  try {
    const configSnap = await getDoc(doc(db, 'storeConfig', 'catalog'));
    if (configSnap.exists()) {
      const data = configSnap.data();
      configExists = true;
      config = {
        brandName: String(data.brandName || STORE_DEFAULTS.brandName),
        whatsapp: String(data.whatsapp || STORE_DEFAULTS.whatsapp),
        whatsappDisplay: String(data.whatsappDisplay || STORE_DEFAULTS.whatsappDisplay),
        gamePrice: Number(data.gamePrice) || STORE_DEFAULTS.gamePrice,
        totalGames: Number(data.totalGames) || 0,
        catalogSeeded: Boolean(data.catalogSeeded),
        pixKey: typeof data.pixKey === 'string' && data.pixKey.trim() ? data.pixKey.trim() : `+${STORE_DEFAULTS.whatsapp}`,
        pixReceiverName: typeof data.pixReceiverName === 'string' && data.pixReceiverName.trim() ? data.pixReceiverName.trim() : 'JA GAMES',
        pixCity: typeof data.pixCity === 'string' && data.pixCity.trim() ? data.pixCity.trim() : 'PALMAS',
      };
    }
  } catch (error) {
    // Do not crash storefront for guests if storeConfig isn't readable yet
    console.warn('Could not read storeConfig/catalog:', error);
  }

  try {
    const gamesRef = collection(db, 'games');
    const q = isAdminUser
      ? query(gamesRef, limit(500))
      : query(gamesRef, where('available', '==', true), limit(500));

    const snap = await getDocs(q);
    if (!snap.empty) {
      const dbGames: GameItem[] = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name || ''),
            categories: Array.isArray(data.categories) ? data.categories.map(String) : ['AÇÃO'],
            desc: String(data.desc || ''),
            image: typeof data.image === 'string' && data.image.trim() ? data.image : null,
            price: Number(data.price) || STORE_DEFAULTS.gamePrice,
            available: Boolean(data.available),
            order: typeof data.order === 'number' ? data.order : 9999,
          };
        })
        .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));

      const finalConfig: StoreConfig = {
        ...config,
        totalGames: dbGames.length,
        catalogSeeded: configExists ? config.catalogSeeded : true,
      };
      writeCatalogCache({
        timestamp: Date.now(),
        config: finalConfig,
        games: dbGames,
        fromDatabase: true,
      });
      return { config: finalConfig, games: dbGames, fromDatabase: true };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'games');
  }

  // Database has no seeded game documents yet; show exact bundled catalog until admin seeds DB
  return {
    config: { ...config, catalogSeeded: false, totalGames: INITIAL_GAMES_CATALOG.length },
    games: INITIAL_GAMES_CATALOG.map((g) => ({ ...g })),
    fromDatabase: false,
  };
}

export async function seedFullCatalogToFirestore(
  onProgress?: (done: number, total: number) => void
): Promise<number> {
  const total = INITIAL_GAMES_CATALOG.length;
  const chunkSize = 400;
  let written = 0;

  try {
    for (let i = 0; i < total; i += chunkSize) {
      const chunk = INITIAL_GAMES_CATALOG.slice(i, i + chunkSize);
      const batch = writeBatch(db);
      for (const game of chunk) {
        const ref = doc(db, 'games', game.id);
        batch.set(ref, {
          id: game.id,
          name: clampString(game.name, FIELD_LIMITS.gameNameMax),
          categories: game.categories.slice(0, FIELD_LIMITS.gameCategoriesMax),
          desc: clampString(game.desc, FIELD_LIMITS.gameDescMax),
          image: game.image ? clampString(game.image, FIELD_LIMITS.gameImageMax) : null,
          price: Number(game.price),
          available: true,
          order: game.order,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      written += chunk.length;
      onProgress?.(written, total);
    }

    await setDoc(doc(db, 'storeConfig', 'catalog'), {
      brandName: STORE_DEFAULTS.brandName,
      whatsapp: STORE_DEFAULTS.whatsapp,
      whatsappDisplay: STORE_DEFAULTS.whatsappDisplay,
      gamePrice: STORE_DEFAULTS.gamePrice,
      totalGames: total,
      catalogSeeded: true,
      updatedAt: serverTimestamp(),
    });

    clearCatalogCache();
    return written;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'games');
  }
}

export async function saveStoreConfig(config: {
  brandName: string;
  whatsapp: string;
  whatsappDisplay: string;
  gamePrice: number;
  totalGames: number;
  catalogSeeded: boolean;
  pixKey?: string;
  pixReceiverName?: string;
  pixCity?: string;
}): Promise<void> {
  const cleanDigits = config.whatsapp.replace(/\D/g, '').slice(0, 15);
  if (!FIELD_LIMITS.whatsappPattern.test(cleanDigits)) {
    throw new Error('Número de WhatsApp inválido. Use apenas dígitos com DDI (ex: 5563992679286).');
  }
  const path = 'storeConfig/catalog';
  try {
    await setDoc(doc(db, 'storeConfig', 'catalog'), {
      brandName: clampString(config.brandName || STORE_DEFAULTS.brandName, FIELD_LIMITS.brandNameMax),
      whatsapp: cleanDigits,
      whatsappDisplay: clampString(config.whatsappDisplay || STORE_DEFAULTS.whatsappDisplay, FIELD_LIMITS.whatsappDisplayMax),
      gamePrice: Math.max(0.01, Math.min(10000, Number(config.gamePrice) || STORE_DEFAULTS.gamePrice)),
      totalGames: Math.max(0, Math.min(5000, Math.floor(config.totalGames))),
      catalogSeeded: Boolean(config.catalogSeeded),
      pixKey: clampString(config.pixKey || `+${cleanDigits}`, 80),
      pixReceiverName: clampString(config.pixReceiverName || 'JA GAMES', 40),
      pixCity: clampString(config.pixCity || 'PALMAS', 30),
      updatedAt: serverTimestamp(),
    });
    clearCatalogCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function upsertGameInFirestore(
  input: {
    id?: string;
    name: string;
    categories: string[];
    desc: string;
    image: string | null;
    price: number;
    available: boolean;
    order: number;
  },
  isExisting: boolean
): Promise<GameItem> {
  const id = isExisting && input.id ? input.id : slugifyGameId(input.name);
  if (!FIELD_LIMITS.idPattern.test(id)) {
    throw new Error('Identificador de jogo inválido.');
  }
  const cleanName = clampString(input.name, FIELD_LIMITS.gameNameMax);
  const cleanDesc = clampString(input.desc || 'Jogo digital disponível no catálogo.', FIELD_LIMITS.gameDescMax);
  const cleanCats = input.categories
    .map((c) => clampString(c, FIELD_LIMITS.categoryLabelMax))
    .filter(Boolean)
    .slice(0, FIELD_LIMITS.gameCategoriesMax);
  if (cleanCats.length === 0) cleanCats.push('AÇÃO');
  const cleanImage = input.image?.trim() ? clampString(input.image.trim(), FIELD_LIMITS.gameImageMax) : null;
  const cleanPrice = Math.max(0.01, Math.min(10000, Number(input.price) || STORE_DEFAULTS.gamePrice));
  const cleanOrder = Math.max(0, Math.min(100000, Math.floor(input.order)));

  const path = `games/${id}`;
  try {
    if (isExisting) {
      await updateDoc(doc(db, 'games', id), {
        name: cleanName,
        categories: cleanCats,
        desc: cleanDesc,
        image: cleanImage,
        price: cleanPrice,
        available: input.available,
        order: cleanOrder,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'games', id), {
        id,
        name: cleanName,
        categories: cleanCats,
        desc: cleanDesc,
        image: cleanImage,
        price: cleanPrice,
        available: input.available,
        order: cleanOrder,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    clearCatalogCache();
    return {
      id,
      name: cleanName,
      categories: cleanCats,
      desc: cleanDesc,
      image: cleanImage,
      price: cleanPrice,
      available: input.available,
      order: cleanOrder,
    };
  } catch (error) {
    handleFirestoreError(error, isExisting ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteGameFromFirestore(gameId: string): Promise<void> {
  const path = `games/${gameId}`;
  try {
    await deleteDoc(doc(db, 'games', gameId));
    clearCatalogCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function syncUserProfileOnSignIn(user: User): Promise<void> {
  const userPath = `users/${user.uid}`;
  const privatePath = `users/${user.uid}/private/profile`;
  const displayName = clampString(user.displayName || user.email?.split('@')[0] || 'Cliente', FIELD_LIMITS.displayNameMax);
  const photoURL = user.photoURL ? clampString(user.photoURL, FIELD_LIMITS.photoURLMax) : null;
  const email = clampString(user.email || '', FIELD_LIMITS.emailMax);

  try {
    const existingSnap = await getDoc(doc(db, 'users', user.uid));
    if (existingSnap.exists()) {
      await updateDoc(doc(db, 'users', user.uid), {
        displayName,
        photoURL,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'users', user.uid), {
        ownerId: user.uid,
        displayName,
        photoURL,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }

  if (email) {
    try {
      await setDoc(doc(db, 'users', user.uid, 'private', 'profile'), {
        ownerId: user.uid,
        email,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, privatePath);
    }
  }
}

export async function fetchUserCart(uid: string): Promise<CartEntry[]> {
  const path = `users/${uid}/cart`;
  try {
    const snap = await getDocs(query(collection(db, 'users', uid, 'cart'), limit(100)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          gameId: d.id,
          name: String(data.name || ''),
          price: Number(data.price) || STORE_DEFAULTS.gamePrice,
          image: typeof data.image === 'string' && data.image.trim() ? data.image : null,
          quantity: Math.max(1, Math.min(FIELD_LIMITS.maxQtyPerItem, Number(data.quantity) || 1)),
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function setCartItemInFirestore(uid: string, entry: CartEntry): Promise<void> {
  const path = `users/${uid}/cart/${entry.gameId}`;
  const qty = Math.max(1, Math.min(FIELD_LIMITS.maxQtyPerItem, Math.floor(entry.quantity)));
  try {
    await setDoc(doc(db, 'users', uid, 'cart', entry.gameId), {
      ownerId: uid,
      gameId: entry.gameId,
      name: clampString(entry.name, FIELD_LIMITS.gameNameMax),
      price: Math.max(0.01, Math.min(10000, Number(entry.price) || STORE_DEFAULTS.gamePrice)),
      image: entry.image ? clampString(entry.image, FIELD_LIMITS.gameImageMax) : null,
      quantity: qty,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeCartItemFromFirestore(uid: string, gameId: string): Promise<void> {
  const path = `users/${uid}/cart/${gameId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'cart', gameId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function clearCartInFirestore(uid: string, gameIds: string[]): Promise<void> {
  if (gameIds.length === 0) return;
  const path = `users/${uid}/cart`;
  try {
    const batch = writeBatch(db);
    for (const gameId of gameIds.slice(0, 400)) {
      batch.delete(doc(db, 'users', uid, 'cart', gameId));
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createOrderInFirestore(
  user: User,
  entries: CartEntry[],
  itemsSummary: string,
  paymentMethod: PaymentMethod = 'whatsapp'
): Promise<OrderRecord> {
  const orderId = `ord-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const orderPath = `orders/${orderId}`;
  const totalQty = Math.min(
    FIELD_LIMITS.maxTotalQty,
    entries.reduce((sum, item) => sum + item.quantity, 0)
  );
  const { total: totalValue } = calculateCartTotals(entries);
  const customerName = clampString(
    user.displayName || user.email?.split('@')[0] || 'Cliente JA Games',
    FIELD_LIMITS.displayNameMax
  );
  const summaryTrimmed = clampString(itemsSummary, FIELD_LIMITS.itemsSummaryMax);

  try {
    const batch = writeBatch(db);
    const orderRef = doc(db, 'orders', orderId);
    batch.set(orderRef, {
      ownerId: user.uid,
      customerName,
      totalQty,
      totalValue,
      itemsSummary: summaryTrimmed,
      status: 'pendente',
      paymentMethod,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    for (const entry of entries.slice(0, 100)) {
      const itemRef = doc(db, 'orders', orderId, 'items', entry.gameId);
      const qty = Math.max(1, Math.min(FIELD_LIMITS.maxQtyPerItem, entry.quantity));
      batch.set(itemRef, {
        ownerId: user.uid,
        gameId: entry.gameId,
        name: clampString(entry.name, FIELD_LIMITS.gameNameMax),
        unitPrice: Number(entry.price),
        quantity: qty,
        subtotal: Number((entry.price * qty).toFixed(2)),
      });
    }

    await batch.commit();

    return {
      id: orderId,
      ownerId: user.uid,
      customerName,
      totalQty,
      totalValue,
      itemsSummary: summaryTrimmed,
      status: 'pendente',
      paymentMethod,
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, orderPath);
  }
}

export async function fetchUserOrders(uid: string): Promise<OrderRecord[]> {
  const path = 'orders';
  try {
    const snap = await getDocs(
      query(collection(db, 'orders'), where('ownerId', '==', uid), limit(50))
    );
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
        return {
          id: d.id,
          ownerId: String(data.ownerId || ''),
          customerName: String(data.customerName || ''),
          totalQty: Number(data.totalQty) || 0,
          totalValue: Number(data.totalValue) || 0,
          itemsSummary: String(data.itemsSummary || ''),
          status: (data.status as OrderStatus) || 'pendente',
          paymentMethod: (data.paymentMethod as PaymentMethod) || 'whatsapp',
          createdAtMs: ts,
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllOrdersForAdmin(): Promise<OrderRecord[]> {
  const path = 'orders';
  try {
    const snap = await getDocs(query(collection(db, 'orders'), limit(100)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
        return {
          id: d.id,
          ownerId: String(data.ownerId || ''),
          customerName: String(data.customerName || ''),
          totalQty: Number(data.totalQty) || 0,
          totalValue: Number(data.totalValue) || 0,
          itemsSummary: String(data.itemsSummary || ''),
          status: (data.status as OrderStatus) || 'pendente',
          paymentMethod: (data.paymentMethod as PaymentMethod) || 'whatsapp',
          createdAtMs: ts,
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchOrderItems(orderId: string): Promise<OrderLineItem[]> {
  const path = `orders/${orderId}/items`;
  try {
    const snap = await getDocs(query(collection(db, 'orders', orderId, 'items'), limit(100)));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        gameId: String(data.gameId || d.id),
        name: String(data.name || ''),
        unitPrice: Number(data.unitPrice) || 0,
        quantity: Number(data.quantity) || 1,
        subtotal: Number(data.subtotal) || 0,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createGameRequestInFirestore(
  user: User,
  input: {
    customerName: string;
    gameName: string;
    platform: GameRequestPlatform;
    notes: string;
  }
): Promise<GameRequestRecord> {
  const requestId = `req-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `gameRequests/${requestId}`;
  const customerName = clampString(
    input.customerName || user.displayName || user.email?.split('@')[0] || 'Cliente',
    FIELD_LIMITS.displayNameMax
  );
  const gameName = clampString(input.gameName, FIELD_LIMITS.gameNameMax);
  const notes = clampString(input.notes, FIELD_LIMITS.requestNotesMax);

  try {
    await setDoc(doc(db, 'gameRequests', requestId), {
      ownerId: user.uid,
      customerName,
      gameName,
      platform: input.platform,
      notes,
      status: 'aberto',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return {
      id: requestId,
      ownerId: user.uid,
      customerName,
      gameName,
      platform: input.platform,
      notes,
      status: 'aberto',
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAllGameRequestsForAdmin(): Promise<GameRequestRecord[]> {
  const path = 'gameRequests';
  try {
    const snap = await getDocs(query(collection(db, 'gameRequests'), limit(100)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
        return {
          id: d.id,
          ownerId: String(data.ownerId || ''),
          customerName: String(data.customerName || ''),
          gameName: String(data.gameName || ''),
          platform: (data.platform as GameRequestPlatform) || 'Steam',
          notes: String(data.notes || ''),
          status: (data.status as GameRequestStatus) || 'aberto',
          createdAtMs: ts,
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateGameRequestStatus(
  requestId: string,
  status: GameRequestStatus
): Promise<void> {
  const path = `gameRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'gameRequests', requestId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
