export interface StoreConfig {
  brandName: string;
  whatsapp: string;
  whatsappDisplay: string;
  gamePrice: number;
  totalGames: number;
  catalogSeeded: boolean;
  pixKey?: string;
  pixReceiverName?: string;
  pixCity?: string;
  updatedAt?: unknown;
}

export interface GameItem {
  id: string;
  name: string;
  categories: string[];
  desc: string;
  image: string | null;
  price: number;
  available: boolean;
  order: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CartEntry {
  gameId: string;
  name: string;
  price: number;
  image: string | null;
  quantity: number;
}

export type OrderStatus = 'pendente' | 'confirmado' | 'entregue' | 'cancelado';
export type PaymentMethod = 'pix' | 'credito' | 'debito' | 'whatsapp';

export interface OrderRecord {
  id: string;
  ownerId: string;
  customerName: string;
  totalQty: number;
  totalValue: number;
  itemsSummary: string;
  status: OrderStatus;
  paymentMethod?: PaymentMethod;
  createdAtMs: number;
}

export interface OrderLineItem {
  gameId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export const GAME_REQUEST_PLATFORMS = [
  'Steam',
  'Epic Games',
  'Ubisoft Connect',
  'EA App',
  'Battle.net',
  'Outra',
] as const;

export type GameRequestPlatform = (typeof GAME_REQUEST_PLATFORMS)[number];
export type GameRequestStatus = 'aberto' | 'respondido' | 'concluido';

export interface GameRequestRecord {
  id: string;
  ownerId: string;
  customerName: string;
  gameName: string;
  platform: GameRequestPlatform;
  notes: string;
  status: GameRequestStatus;
  createdAtMs: number;
}

export const FIELD_LIMITS = {
  idPattern: /^[a-zA-Z0-9_-]+$/,
  idMax: 128,
  brandNameMax: 60,
  whatsappPattern: /^[0-9]{10,15}$/,
  whatsappDisplayMax: 30,
  gameNameMax: 120,
  gameDescMax: 300,
  gameImageMax: 400,
  gameCategoriesMax: 5,
  categoryLabelMax: 60,
  displayNameMax: 100,
  photoURLMax: 500,
  emailMax: 160,
  phoneMax: 30,
  itemsSummaryMax: 2000,
  requestNotesMax: 500,
  maxQtyPerItem: 99,
  maxTotalQty: 500,
} as const;

export const PROMO_COUPON_CODE = 'JAGAMES10';
export const PROMO_MIN_GAMES = 4; // acima de 3 jogos
export const PROMO_DISCOUNT_RATE = 0.2; // 20%

export interface CartTotals {
  totalQty: number;
  subtotal: number;
  discountEligible: boolean;
  discountAmount: number;
  total: number;
  remainingForDiscount: number;
}

export function calculateCartTotals(entries: CartEntry[]): CartTotals {
  const totalQty = entries.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    entries.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );
  const discountEligible = totalQty >= PROMO_MIN_GAMES;
  const discountAmount = discountEligible
    ? Number((subtotal * PROMO_DISCOUNT_RATE).toFixed(2))
    : 0;
  const total = Number(Math.max(0, subtotal - discountAmount).toFixed(2));
  const remainingForDiscount = Math.max(0, PROMO_MIN_GAMES - totalQty);
  return {
    totalQty,
    subtotal,
    discountEligible,
    discountAmount,
    total,
    remainingForDiscount,
  };
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function slugifyGameId(input: string): string {
  const cleaned = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return cleaned || `game-${Date.now()}`;
}
