import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Database,
  Gamepad2,
  MessageCircle,
  Search,
  ShoppingCart,
  Tag,
  X,
  Zap,
} from 'lucide-react';
import heroNeonBg from './assets/images/hero_neon_background_1798410878859.jpg';
import { AdminModal } from './components/AdminModal';
import { CartDrawer } from './components/CartDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GameCard } from './components/GameCard';
import { GameRequestTab } from './components/GameRequestTab';
import { Header } from './components/Header';
import { MascotHero } from './components/MascotHero';
import { NeonCursor } from './components/NeonCursor';
import { OrdersModal } from './components/OrdersModal';
import { FirebaseProvider, useAuth } from './contexts/AuthContext';
import { STORE_DEFAULTS } from './data/gamesCatalog';
import {
  clearCartInFirestore,
  createOrderInFirestore,
  fetchUserCart,
  getDefaultStoreConfig,
  loadStorefrontCatalog,
  removeCartItemFromFirestore,
  setCartItemInFirestore,
  upsertGameInFirestore,
} from './lib/storeService';
import {
  fetchSteamDetails,
  fetchSteamFeatured,
  searchSteamGames,
  SteamCatalogGame,
} from './lib/steamApi';
import { CartEntry, formatBRL, GameItem, OrderRecord, PaymentMethod, StoreConfig } from './types/store';

const GUEST_CART_KEY = 'jaGamesCartV2';
const PAGE_STEP = 36;

function readGuestCart(): CartEntry[] {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeGuestCart(entries: CartEntry[]): void {
  try {
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage errors
  }
}

function Storefront() {
  const { user, authReady, isAdmin, authError, clearAuthError, signInWithGoogle } = useAuth();

  const [config, setConfig] = useState<StoreConfig>(getDefaultStoreConfig);
  const [games, setGames] = useState<GameItem[]>([]);
  const [fromDatabase, setFromDatabase] = useState(false);
  const [catalogLoading, setCatalogLoading] = useState(true);

  const [currentCategory, setCurrentCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortMode, setSortMode] = useState<'default' | 'asc' | 'desc'>('default');
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);

  const [cart, setCart] = useState<CartEntry[]>(() => readGuestCart());
  const [cartOpen, setCartOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  // Live Steam integration & Support request tabs
  const [catalogSource, setCatalogSource] = useState<'local' | 'steam' | 'request'>('local');
  const [requestInitialName, setRequestInitialName] = useState('');
  const [steamQuery, setSteamQuery] = useState('');
  const [steamGames, setSteamGames] = useState<SteamCatalogGame[]>([]);
  const [steamLoading, setSteamLoading] = useState(false);
  const [steamError, setSteamError] = useState<string | null>(null);
  const [savingSteamId, setSavingSteamId] = useState<number | null>(null);
  const [steamToast, setSteamToast] = useState<string | null>(null);

  const openRequestTab = (gameName = '') => {
    setRequestInitialName(gameName);
    setCatalogSource('request');
    const section = document.getElementById('jogos');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const refreshCatalog = useCallback(
    async (forceRefresh = false) => {
      setCatalogLoading(true);
      try {
        const result = await loadStorefrontCatalog(isAdmin, forceRefresh);
        setConfig(result.config);
        setGames(result.games);
        setFromDatabase(result.fromDatabase);
      } catch (err) {
        console.warn('Catalog load fallback:', err);
      } finally {
        setCatalogLoading(false);
      }
    },
    [isAdmin]
  );

  useEffect(() => {
    if (!authReady) return;
    void refreshCatalog(false);
  }, [authReady, isAdmin, refreshCatalog]);

  // Synchronize cart with Firestore whenever user signs in (and merge guest cart items)
  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      setCart(readGuestCart());
      return;
    }

    let active = true;
    const syncCart = async () => {
      try {
        const remote = await fetchUserCart(user.uid);
        const guest = readGuestCart();
        const mergedMap = new Map<string, CartEntry>();

        for (const item of remote) {
          mergedMap.set(item.gameId, { ...item });
        }
        if (guest.length > 0 && user.emailVerified) {
          for (const gItem of guest) {
            const existing = mergedMap.get(gItem.gameId);
            const nextQty = Math.min(99, (existing?.quantity || 0) + gItem.quantity);
            const mergedEntry: CartEntry = { ...gItem, quantity: nextQty };
            mergedMap.set(gItem.gameId, mergedEntry);
            void setCartItemInFirestore(user.uid, mergedEntry);
          }
          localStorage.removeItem(GUEST_CART_KEY);
        }

        if (active) {
          setCart(Array.from(mergedMap.values()).sort((a, b) => a.name.localeCompare(b.name)));
        }
      } catch (err) {
        console.warn('Could not sync remote cart:', err);
      }
    };

    void syncCart();
    return () => {
      active = false;
    };
  }, [authReady, user]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(PAGE_STEP);
  }, [currentCategory, searchTerm, sortMode]);

  // Live Steam featured & debounced search
  useEffect(() => {
    if (catalogSource !== 'steam') return;
    let active = true;
    const trimmed = steamQuery.trim();
    setSteamError(null);

    const timer = setTimeout(async () => {
      setSteamLoading(true);
      try {
        const list =
          trimmed.length >= 2 ? await searchSteamGames(trimmed) : await fetchSteamFeatured();
        if (active) setSteamGames(list);
      } catch {
        if (active) {
          setSteamError('Não foi possível consultar o catálogo ao vivo da Steam agora.');
          setSteamGames([]);
        }
      } finally {
        if (active) setSteamLoading(false);
      }
    }, trimmed.length >= 2 ? 320 : 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [catalogSource, steamQuery]);

  const handleSaveSteamToCatalog = async (sGame: SteamCatalogGame) => {
    setSavingSteamId(sGame.appid);
    try {
      const existing = games.find((g) => g.id === sGame.id);
      const details = await fetchSteamDetails(sGame.appid);
      await upsertGameInFirestore(
        {
          id: sGame.id,
          name: sGame.name,
          categories: details.categories,
          desc: details.desc || sGame.desc,
          image: details.image || sGame.image,
          price: config.gamePrice,
          available: true,
          order: existing ? existing.order : games.length,
        },
        Boolean(existing)
      );
      await refreshCatalog(true);
      setSteamToast(`"${sGame.name}" foi salvo no banco de dados com capa oficial.`);
      setTimeout(() => setSteamToast(null), 3500);
    } catch {
      setSteamToast('Não foi possível salvar no banco agora.');
      setTimeout(() => setSteamToast(null), 3500);
    } finally {
      setSavingSteamId(null);
    }
  };

  const categories = useMemo(() => {
    const present = new Set<string>();
    for (const g of games) {
      for (const c of g.categories) present.add(c);
    }
    const ordered = STORE_DEFAULTS.categoryOrder.filter((c) => present.has(c));
    const extras = Array.from(present).filter(
      (c) => !(STORE_DEFAULTS.categoryOrder as readonly string[]).includes(c)
    );
    return ['Todos', ...ordered, ...extras];
  }, [games]);

  const filteredGames = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const list = games.filter((g) => {
      if (!isAdmin && !g.available) return false;
      const matchesCat = currentCategory === 'Todos' || g.categories.includes(currentCategory);
      if (!matchesCat) return false;
      if (!term) return true;
      return (
        g.name.toLowerCase().includes(term) ||
        g.categories.some((c) => c.toLowerCase().includes(term))
      );
    });

    if (sortMode === 'asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortMode === 'desc') return [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [games, isAdmin, currentCategory, searchTerm, sortMode]);

  const displayedGames = useMemo(
    () => filteredGames.slice(0, visibleCount),
    [filteredGames, visibleCount]
  );

  const cartQtyMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) map[item.gameId] = item.quantity;
    return map;
  }, [cart]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (game: GameItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.gameId === game.id);
      let updatedEntry: CartEntry;
      let next: CartEntry[];
      if (idx >= 0) {
        const nextQty = Math.min(99, prev[idx].quantity + 1);
        updatedEntry = { ...prev[idx], quantity: nextQty };
        next = prev.map((it, i) => (i === idx ? updatedEntry : it));
      } else {
        updatedEntry = {
          gameId: game.id,
          name: game.name,
          price: game.price,
          image: game.image,
          quantity: 1,
        };
        next = [...prev, updatedEntry];
      }
      if (user && user.emailVerified) {
        void setCartItemInFirestore(user.uid, updatedEntry);
      } else {
        writeGuestCart(next);
      }
      return next;
    });
    setCartOpen(true);
  };

  const handleChangeQty = (gameId: string, delta: number) => {
    setCart((prev) => {
      const target = prev.find((item) => item.gameId === gameId);
      if (!target) return prev;
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        const next = prev.filter((item) => item.gameId !== gameId);
        if (user && user.emailVerified) {
          void removeCartItemFromFirestore(user.uid, gameId);
        } else {
          writeGuestCart(next);
        }
        return next;
      }
      const clamped = Math.min(99, nextQty);
      const updated = { ...target, quantity: clamped };
      const next = prev.map((item) => (item.gameId === gameId ? updated : item));
      if (user && user.emailVerified) {
        void setCartItemInFirestore(user.uid, updated);
      } else {
        writeGuestCart(next);
      }
      return next;
    });
  };

  const handleRemoveItem = (gameId: string) => {
    setCart((prev) => {
      const next = prev.filter((item) => item.gameId !== gameId);
      if (user && user.emailVerified) {
        void removeCartItemFromFirestore(user.uid, gameId);
      } else {
        writeGuestCart(next);
      }
      return next;
    });
  };

  const handleClearCart = () => {
    const ids = cart.map((item) => item.gameId);
    setCart([]);
    if (user && user.emailVerified) {
      void clearCartInFirestore(user.uid, ids);
    } else {
      localStorage.removeItem(GUEST_CART_KEY);
    }
  };

  const handleCheckoutSaveOrder = async (
    summary: string,
    paymentMethod: PaymentMethod
  ): Promise<OrderRecord | null> => {
    if (!user || !user.emailVerified || cart.length === 0) return null;
    const saved = await createOrderInFirestore(user, cart, summary, paymentMethod);
    const ids = cart.map((item) => item.gameId);
    setCart([]);
    void clearCartInFirestore(user.uid, ids);
    return saved;
  };

  const whatsappGeneralUrl = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(
    'Olá, JA Games! Gostaria de consultar os jogos disponíveis.'
  )}`;

  return (
    <div className="min-h-screen bg-[#05070b] text-[#f5f7fb]">
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenRequestTab={() => openRequestTab()}
      />

      {authError && (
        <div className="border-b border-red-500/20 bg-red-500/10 px-4 py-2.5 text-center text-xs text-red-200">
          <span className="mr-3">{authError}</span>
          <button
            type="button"
            onClick={clearAuthError}
            className="cursor-pointer font-semibold underline hover:text-white"
          >
            Fechar
          </button>
        </div>
      )}

      {isAdmin && !catalogLoading && !fromDatabase && (
        <div className="border-b border-[#74ff00]/25 bg-[#0b1410] px-4 py-2.5">
          <div className="mx-auto flex w-[min(1200px,92%)] flex-wrap items-center justify-between gap-3 text-xs">
            <span className="flex items-center gap-2 text-[#dce2eb]">
              <Database className="h-4 w-4 shrink-0 text-[#74ff00]" />
              Os 455 jogos ainda não foram gravados no banco Firestore.
            </span>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="cursor-pointer rounded-lg bg-[#74ff00] px-3.5 py-1.5 font-bold text-[#071000] hover:bg-[#8cff32]"
            >
              Salvar 455 jogos no banco
            </button>
          </div>
        </div>
      )}

      <main id="inicio">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/[0.08]">
          <img
            src={heroNeonBg}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(5,7,11,0.76) 0%, rgba(5,7,11,0.52) 45%, rgba(5,7,11,0.16) 78%, rgba(5,7,11,0.28) 100%), linear-gradient(180deg, rgba(5,7,11,0.35) 0%, transparent 25%, transparent 82%, rgba(5,7,11,0.88) 100%)',
            }}
            aria-hidden="true"
          />

          <div className="relative mx-auto grid min-h-[500px] w-[min(1200px,92%)] grid-cols-1 items-end gap-8 pt-12 lg:grid-cols-[1.12fr_0.88fr] lg:pt-14">
            <div className="max-w-[640px] self-center pb-12 lg:pb-16">
              <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#74ff00]">
                JA GAMES · STEAM
              </p>
              <h1
                className="font-display mb-5 text-[clamp(2.5rem,5.5vw,4.6rem)] font-extrabold leading-[1.0] tracking-[-0.04em] text-[#f5f7fb]"
                style={{ textWrap: 'balance' }}
              >
                Seu próximo jogo
                <br />
                <strong className="font-extrabold text-[#74ff00] drop-shadow-[0_0_28px_rgba(116,255,0,0.22)]">
                  começa aqui.
                </strong>
              </h1>
              <p className="max-w-[600px] text-[16px] leading-[1.7] text-[#c8d0dc] sm:text-[17px]">
                Escolha seu jogo por apenas{' '}
                <strong className="font-bold text-[#74ff00]">{formatBRL(config.gamePrice)}</strong> e
                clique em <strong className="font-semibold text-[#f5f7fb]">Adicionar ao carrinho</strong>.
                O pedido já vai pronto para o WhatsApp da JA Games.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#jogos"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#74ff00] px-6 py-3 text-sm font-bold text-[#071000] shadow-[0_0_25px_rgba(116,255,0,0.18)] transition-all hover:bg-[#8cff32]"
                >
                  Ver jogos
                </a>
                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-[#f5f7fb] transition-colors hover:border-[#74ff00]/45 hover:bg-white/[0.06]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Falar no WhatsApp
                </a>
              </div>

              <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#74ff00]/30 bg-[#74ff00]/[0.08] px-3.5 py-2 text-xs text-[#e6ffd1]">
                <Tag className="h-3.5 w-3.5 shrink-0 text-[#74ff00]" />
                <span>
                  Cupom <strong className="font-mono font-bold text-[#74ff00]">JAGAMES10</strong> — acima de 3 jogos você ganha{' '}
                  <strong className="font-bold text-[#f5f7fb]">20% de desconto</strong>
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#c4cad4]">
                <span>Atendimento direto</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>Catálogo organizado</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>Compra pelo WhatsApp</span>
              </div>
            </div>

            <div className="relative flex items-end justify-center lg:justify-end">
              <MascotHero className="max-w-[340px] sm:max-w-[390px] lg:max-w-[430px]" />
            </div>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="jogos" className="py-16 sm:py-20">
          <div className="mx-auto w-[min(1200px,92%)]">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0b1018] p-1">
                <button
                  type="button"
                  onClick={() => setCatalogSource('local')}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-bold transition-colors ${
                    catalogSource === 'local'
                      ? 'bg-[#74ff00] text-[#071000]'
                      : 'text-[#c4cad4] hover:text-[#f5f7fb]'
                  }`}
                >
                  Catálogo JA Games ({games.length})
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogSource('steam')}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-bold transition-colors ${
                    catalogSource === 'steam'
                      ? 'bg-[#74ff00] text-[#071000]'
                      : 'text-[#c4cad4] hover:text-[#f5f7fb]'
                  }`}
                >
                  Explorar toda a Steam
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogSource('request')}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-bold transition-colors ${
                    catalogSource === 'request'
                      ? 'bg-[#74ff00] text-[#071000]'
                      : 'text-[#c4cad4] hover:text-[#f5f7fb]'
                  }`}
                >
                  Não achou? Pedir jogo
                </button>
              </div>
              {steamToast && (
                <p className="rounded-lg border border-[#74ff00]/30 bg-[#74ff00]/10 px-3.5 py-1.5 text-xs font-medium text-[#cfff9e]">
                  {steamToast}
                </p>
              )}
            </div>

            {catalogSource === 'request' ? (
              <GameRequestTab
                initialGameName={requestInitialName}
                user={user}
                whatsapp={config.whatsapp}
                whatsappDisplay={config.whatsappDisplay}
                basePrice={config.gamePrice}
                onRequestSignIn={() => void signInWithGoogle()}
              />
            ) : catalogSource === 'steam' ? (
              <div>
                <div className="mb-7 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
                  <div>
                    <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#1da1ff]">
                      STEAM AO VIVO
                    </p>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-[#f5f7fb] sm:text-4xl">
                      Todos os jogos da Steam
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#98a2b3]">
                      Pesquise qualquer título oficial da Steam em tempo real com capa HD e adicione ao seu pedido por{' '}
                      <strong className="font-semibold text-[#74ff00]">
                        {formatBRL(config.gamePrice)}
                      </strong>
                      .
                    </p>
                  </div>

                  <div className="relative w-full sm:w-[360px]">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />
                    <input
                      type="search"
                      value={steamQuery}
                      onChange={(e) => setSteamQuery(e.target.value)}
                      placeholder="Buscar qualquer jogo na Steam..."
                      aria-label="Buscar qualquer jogo na Steam"
                      className="min-h-[46px] w-full rounded-xl border border-[#1da1ff]/35 bg-[#0b1018] pl-10 pr-9 text-sm text-[#f5f7fb] placeholder:text-[#98a2b3] outline-none transition-colors focus:border-[#74ff00]/70"
                    />
                    {steamQuery && (
                      <button
                        type="button"
                        onClick={() => setSteamQuery('')}
                        aria-label="Limpar busca da Steam"
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#98a2b3] hover:text-[#f5f7fb]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                {steamLoading ? (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-[380px] animate-pulse rounded-[20px] border border-white/[0.06] bg-[#0b1018]"
                      />
                    ))}
                  </div>
                ) : steamError ? (
                  <div className="rounded-2xl border border-red-500/20 bg-red-500/10 py-14 text-center text-sm text-red-200">
                    {steamError}
                  </div>
                ) : steamGames.length === 0 ? (
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0b1018] py-16 text-center">
                    <Gamepad2 className="mx-auto mb-3 h-10 w-10 text-[#98a2b3]/60" />
                    <p className="font-display text-lg font-semibold text-[#f5f7fb]">
                      Nenhum jogo encontrado na Steam
                    </p>
                    <p className="mt-1 text-sm text-[#98a2b3]">
                      Digite pelo menos 2 letras ou peça esse jogo diretamente ao nosso suporte.
                    </p>
                    <button
                      type="button"
                      onClick={() => openRequestTab(steamQuery.trim())}
                      className="mt-5 cursor-pointer rounded-xl bg-[#74ff00] px-5 py-2.5 text-xs font-bold text-[#071000] hover:bg-[#8cff32]"
                    >
                      Pedir "{steamQuery.trim() || 'meu jogo'}" ao suporte
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="mb-4 text-xs font-medium text-[#98a2b3]">
                      {steamQuery.trim().length >= 2
                        ? `Resultados ao vivo da Steam para "${steamQuery.trim()}" (${steamGames.length})`
                        : `Destaques, mais vendidos e lançamentos da Steam (${steamGames.length})`}
                    </p>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {steamGames.map((sGame, idx) => {
                        const mappedGame: GameItem = {
                          id: sGame.id,
                          name: sGame.name,
                          categories: sGame.categories,
                          desc: sGame.desc,
                          image: sGame.image,
                          price: config.gamePrice,
                          available: true,
                          order: idx,
                        };
                        const alreadySaved = games.some(
                          (g) => g.id === sGame.id || g.name.toLowerCase() === sGame.name.toLowerCase()
                        );
                        return (
                          <GameCard
                            key={sGame.appid}
                            game={mappedGame}
                            fallbackImage={sGame.fallbackImage}
                            cartQty={cartQtyMap[sGame.id] || 0}
                            onAdd={handleAddToCart}
                            secondaryAction={
                              isAdmin ? (
                                <button
                                  type="button"
                                  disabled={savingSteamId === sGame.appid}
                                  onClick={() => handleSaveSteamToCatalog(sGame)}
                                  className="w-full cursor-pointer rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-[#dce2eb] transition-colors hover:border-[#74ff00]/50 hover:text-[#74ff00] disabled:opacity-50"
                                >
                                  {savingSteamId === sGame.appid
                                    ? 'Salvando no banco...'
                                    : alreadySaved
                                    ? 'Atualizar capa no banco'
                                    : 'Salvar no catálogo do site'}
                                </button>
                              ) : undefined
                            }
                          />
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div>
                <div className="mb-7 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
                  <div>
                    <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#74ff00]">
                      CATÁLOGO
                    </p>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-[#f5f7fb] sm:text-4xl">
                      Encontre seu jogo{' '}
                      <span className="tabular-nums ml-1.5 text-sm font-medium text-[#98a2b3]">
                        {filteredGames.length} {filteredGames.length === 1 ? 'jogo' : 'jogos'}
                      </span>
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#98a2b3]">
                      Todos os jogos por{' '}
                      <strong className="font-semibold text-[#f5f7fb]">
                        {formatBRL(config.gamePrice)}
                      </strong>
                      . Não achou aqui? Use a aba{' '}
                      <button
                        type="button"
                        onClick={() => setCatalogSource('steam')}
                        className="cursor-pointer font-semibold text-[#1da1ff] hover:underline"
                      >
                        Explorar toda a Steam
                      </button>
                      .
                    </p>
                  </div>

                  <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
                    <div className="relative w-full sm:w-[270px]">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />
                      <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Buscar jogo..."
                        aria-label="Buscar jogo"
                        className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#0b1018] pl-10 pr-9 text-sm text-[#f5f7fb] placeholder:text-[#98a2b3] outline-none transition-colors focus:border-[#74ff00]/60"
                      />
                      {searchTerm && (
                        <button
                          type="button"
                          onClick={() => setSearchTerm('')}
                          aria-label="Limpar busca"
                          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#98a2b3] hover:text-[#f5f7fb]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <select
                      value={sortMode}
                      onChange={(e) => setSortMode(e.target.value as 'default' | 'asc' | 'desc')}
                      aria-label="Ordenar jogos"
                      className="min-h-[44px] cursor-pointer rounded-xl border border-white/10 bg-[#0b1018] px-3.5 text-sm font-medium text-[#dce2eb] outline-none focus:border-[#74ff00]/60"
                    >
                      <option value="default">Ordem do catálogo</option>
                      <option value="asc">Nome: A–Z</option>
                      <option value="desc">Nome: Z–A</option>
                    </select>
                  </div>
                </div>

                {/* Category filter tabs */}
                <div className="no-scrollbar mb-7 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap">
                  {categories.map((cat) => {
                    const active = cat === currentCategory;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCurrentCategory(cat)}
                        className={`min-h-[38px] cursor-pointer whitespace-nowrap shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#74ff00] bg-[#74ff00] text-[#071000]'
                            : 'border-white/10 bg-[#0a0e15] text-[#cbd2dc] hover:border-[#74ff00]/50 hover:text-[#74ff00]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {catalogLoading ? (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-[380px] animate-pulse rounded-[20px] border border-white/[0.06] bg-[#0b1018]"
                      />
                    ))}
                  </div>
                ) : filteredGames.length === 0 ? (
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0b1018] py-16 text-center">
                    <Gamepad2 className="mx-auto mb-3 h-10 w-10 text-[#98a2b3]/60" />
                    <p className="font-display text-lg font-semibold text-[#f5f7fb]">
                      Nenhum jogo encontrado no catálogo principal
                    </p>
                    <p className="mt-1 text-sm text-[#98a2b3]">
                      Pesquise diretamente em toda a loja da Steam.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSteamQuery(searchTerm);
                          setCatalogSource('steam');
                        }}
                        className="cursor-pointer rounded-xl bg-[#74ff00] px-5 py-2.5 text-xs font-bold text-[#071000] hover:bg-[#8cff32]"
                      >
                        Buscar "{searchTerm || 'jogo'}" na Steam
                      </button>
                      <button
                        type="button"
                        onClick={() => openRequestTab(searchTerm.trim())}
                        className="cursor-pointer rounded-xl border border-[#74ff00]/45 bg-[#74ff00]/10 px-4 py-2.5 text-xs font-bold text-[#74ff00] hover:bg-[#74ff00]/20"
                      >
                        Pedir ao suporte
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchTerm('');
                          setCurrentCategory('Todos');
                        }}
                        className="cursor-pointer rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-[#f5f7fb] hover:border-[#74ff00]/50 hover:text-[#74ff00]"
                      >
                        Limpar filtros
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {displayedGames.map((game) => (
                        <GameCard
                          key={game.id}
                          game={game}
                          cartQty={cartQtyMap[game.id] || 0}
                          onAdd={handleAddToCart}
                        />
                      ))}
                    </div>

                    {displayedGames.length < filteredGames.length && (
                      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setVisibleCount((prev) => prev + PAGE_STEP)}
                          className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-xl border border-[#74ff00]/45 bg-[#74ff00]/10 px-6 py-2.5 text-sm font-bold text-[#74ff00] transition-colors hover:bg-[#74ff00]/20"
                        >
                          Carregar mais jogos (restam{' '}
                          <span className="tabular-nums mx-1">
                            {filteredGames.length - displayedGames.length}
                          </span>
                          )
                        </button>
                        <button
                          type="button"
                          onClick={() => setVisibleCount(filteredGames.length)}
                          className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-xl border border-white/10 px-5 py-2.5 text-xs font-semibold text-[#c4cad4] transition-colors hover:border-white/25 hover:text-[#f5f7fb]"
                        >
                          Mostrar todos ({filteredGames.length})
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </section>

        {/* How it works */}
        <section id="como-funciona" className="border-t border-white/[0.06] py-16 sm:py-20">
          <div className="mx-auto w-[min(1200px,92%)]">
            <div className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#74ff00]">
                COMO FUNCIONA
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#f5f7fb] sm:text-4xl">
                Do catálogo ao WhatsApp em poucos cliques
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  num: '01',
                  Icon: Gamepad2,
                  title: 'Escolha o jogo',
                  desc: 'Navegue pelo catálogo e encontre o título que deseja.',
                },
                {
                  num: '02',
                  Icon: ShoppingCart,
                  title: 'Monte seu carrinho',
                  desc: 'Adicione quantos jogos quiser e escolha várias unidades do mesmo jogo.',
                },
                {
                  num: '03',
                  Icon: Zap,
                  title: 'Finalize no WhatsApp',
                  desc: 'A mensagem abre pronta no atendimento para você concluir a compra.',
                },
              ].map(({ num, Icon, title, desc }) => (
                <article
                  key={num}
                  className="relative rounded-[20px] border border-white/[0.08] bg-[#0a0f16] p-7"
                >
                  <span className="font-display tabular-nums absolute right-6 top-5 text-3xl font-bold text-[#74ff00]/25">
                    {num}
                  </span>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#74ff00]/25 bg-[#74ff00]/10 text-[#74ff00]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mb-2 text-lg font-bold text-[#f5f7fb]">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#98a2b3]">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section id="atendimento" className="pb-20 pt-4">
          <div className="mx-auto w-[min(1200px,92%)]">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] border border-[#74ff00]/25 bg-gradient-to-r from-[#0b1410] to-[#09111a] p-8 sm:p-10 md:flex-row md:items-center">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#74ff00]">
                  ATENDIMENTO
                </p>
                <h2 className="font-display text-2xl font-bold text-[#f5f7fb] sm:text-3xl">
                  Não encontrou o jogo?
                </h2>
                <p className="mt-1.5 text-sm text-[#98a2b3]">
                  Fale com a JA Games e consulte outros títulos disponíveis.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openRequestTab()}
                  className="inline-flex min-h-[50px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-[#f5f7fb] transition-colors hover:border-[#74ff00]/50 hover:text-[#74ff00]"
                >
                  Solicitar jogo pelo site
                </button>
                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#74ff00] px-6 py-3 text-sm font-bold text-[#071000] transition-colors hover:bg-[#8cff32]"
                >
                  Chamar no WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] py-10 text-xs text-[#737d8d]">
        <div className="mx-auto flex w-[min(1200px,92%)] flex-col items-center gap-8">
          <div className="inline-flex max-w-full items-center justify-center rounded-xl border border-white/10 bg-white px-5 py-2.5 shadow-md">
            <img
              src="/assets/aistudio/site_seguro_231d48f2.png"
              alt="Compra 100% Segura SSL, Satisfação Garantida e Protegido Site Seguro"
              className="h-auto max-h-14 w-auto max-w-[360px] object-contain sm:max-h-16 sm:max-w-[440px]"
            />
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-2 border-t border-white/[0.06] pt-6 text-center sm:flex-row sm:gap-6">
            <span>© 2026 JA Games. Todos os direitos reservados.</span>
            <span aria-hidden="true" className="hidden text-white/20 sm:inline">
              ·
            </span>
            <span className="tabular-nums">WhatsApp: {config.whatsappDisplay}</span>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        entries={cart}
        whatsapp={config.whatsapp}
        userSignedIn={Boolean(user)}
        userName={user?.displayName || user?.email}
        onChangeQty={handleChangeQty}
        onRemove={handleRemoveItem}
        onClear={handleClearCart}
        onCheckoutSaveOrder={handleCheckoutSaveOrder}
        onRequestSignIn={() => {
          setCartOpen(false);
          void signInWithGoogle();
        }}
      />

      {user && (
        <OrdersModal
          open={ordersOpen}
          onClose={() => setOrdersOpen(false)}
          userId={user.uid}
          whatsapp={config.whatsapp}
        />
      )}

      {isAdmin && (
        <AdminModal
          open={adminOpen}
          onClose={() => setAdminOpen(false)}
          games={games}
          fromDatabase={fromDatabase}
          config={config}
          onCatalogChanged={() => refreshCatalog(true)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <NeonCursor />
      <FirebaseProvider>
        <Storefront />
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
