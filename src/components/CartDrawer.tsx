import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Gamepad2,
  Minus,
  Plus,
  ShoppingCart,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  calculateCartTotals,
  CartEntry,
  formatBRL,
  OrderRecord,
  PaymentMethod,
  PROMO_COUPON_CODE,
  PROMO_MIN_GAMES,
} from '../types/store';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: CartEntry[];
  whatsapp: string;
  userSignedIn: boolean;
  userName?: string | null;
  onChangeQty: (gameId: string, delta: number) => void;
  onRemove: (gameId: string) => void;
  onClear: () => void;
  onCheckoutSaveOrder: (summary: string, paymentMethod: PaymentMethod) => Promise<OrderRecord | null>;
  onRequestSignIn: () => void;
}

export function CartDrawer({
  open,
  onClose,
  entries,
  whatsapp,
  userSignedIn,
  userName,
  onChangeQty,
  onRemove,
  onClear,
  onCheckoutSaveOrder,
  onRequestSignIn,
}: CartDrawerProps) {
  const [saving, setSaving] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [pendingWhatsappUrl, setPendingWhatsappUrl] = useState<string | null>(null);
  const [pendingMessage, setPendingMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const {
    totalQty,
    subtotal,
    discountEligible,
    discountAmount,
    total: totalValue,
    remainingForDiscount,
  } = calculateCartTotals(entries);

  const progressPct = Math.min(100, Math.round((totalQty / PROMO_MIN_GAMES) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponFeedback({
        type: 'info',
        text: `Digite ${PROMO_COUPON_CODE} (20% OFF acima de 3 jogos).`,
      });
      return;
    }
    if (code === PROMO_COUPON_CODE) {
      if (discountEligible) {
        setCouponFeedback({
          type: 'success',
          text: `Cupom ${PROMO_COUPON_CODE} aplicado: -${formatBRL(discountAmount)} (20% OFF)!`,
        });
      } else {
        setCouponFeedback({
          type: 'info',
          text: `Cupom válido! Adicione mais ${remainingForDiscount} ${
            remainingForDiscount === 1 ? 'jogo' : 'jogos'
          } para liberar 20% OFF.`,
        });
      }
      return;
    }
    setCouponFeedback({
      type: 'error',
      text: `Cupom inválido. Use ${PROMO_COUPON_CODE} (20% OFF acima de 3 jogos).`,
    });
  };

  const buildOrderMessage = (orderId?: string) => {
    const lines = entries
      .map((item) => `• ${item.name} — ${item.quantity}x — ${formatBRL(item.price * item.quantity)}`)
      .join('\n');
    const header = orderId
      ? `Olá, JA Games!\nPEDIDO #${orderId.slice(-6).toUpperCase()}${userName ? `\nCliente: ${userName}` : ''}`
      : `Olá, JA Games!\nPEDIDO DE COMPRA${userName ? `\nCliente: ${userName}` : ''}`;

    const totalsBlock = discountEligible
      ? `Subtotal: ${formatBRL(subtotal)}\nCupom ${PROMO_COUPON_CODE} (20% OFF · acima de 3 jogos): -${formatBRL(
          discountAmount
        )}\nTotal da compra: ${formatBRL(totalValue)}`
      : `Total da compra: ${formatBRL(totalValue)}`;

    return `${header}\n\n${lines}\n\nQuantidade total de jogos: ${totalQty}\n${totalsBlock}\n\nQuero finalizar a compra. Pode me orientar com o pagamento e a entrega/acesso?`;
  };

  const handleCheckout = async () => {
    if (entries.length === 0) return;
    setCheckoutError(null);
    setSaving(true);

    const itemLines = entries
      .map((item) => `• ${item.name} (${item.quantity}x) — ${formatBRL(item.price * item.quantity)}`)
      .join('\n');
    const summary = discountEligible
      ? `${itemLines}\nCupom ${PROMO_COUPON_CODE} (20% OFF): -${formatBRL(discountAmount)}`
      : itemLines;

    let savedOrder: OrderRecord | null = null;
    try {
      if (userSignedIn) {
        savedOrder = await onCheckoutSaveOrder(summary, 'whatsapp');
      }
    } catch {
      // Do not block WhatsApp checkout if order history write fails
    }

    const message = buildOrderMessage(savedOrder?.id);
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

    setPendingMessage(message);
    setPendingWhatsappUrl(url);
    if (savedOrder) {
      setConfirmedOrder(savedOrder);
    }
    setSaving(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pendingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const resetCheckoutView = () => {
    setConfirmedOrder(null);
    setPendingWhatsappUrl(null);
    setPendingMessage('');
    setCheckoutError(null);
  };

  if (!open) return null;

  const isInResultScreen = Boolean(pendingWhatsappUrl);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Carrinho de compras">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-dvh w-[min(460px,100vw)] flex-col border-l border-white/10 bg-[#080d14] shadow-[-20px_0_70px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#74ff00]">SEU PEDIDO</p>
            <h2 className="font-display text-2xl font-bold text-[#f5f7fb]">
              Carrinho <span className="tabular-nums text-base font-medium text-[#98a2b3]">{totalQty}</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#f5f7fb] transition-colors hover:border-[#74ff00]/50 hover:text-[#74ff00]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {isInResultScreen ? (
            <div className="space-y-4 rounded-2xl border border-[#74ff00]/30 bg-[#0b1410] p-5">
              <div className="flex items-center gap-2.5 text-[#74ff00]">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <h3 className="font-display text-lg font-bold text-[#f5f7fb]">
                  {confirmedOrder
                    ? `Pedido #${confirmedOrder.id.slice(-6).toUpperCase()} registrado`
                    : 'Pedido pronto para envio'}
                </h3>
              </div>

              <p className="text-xs leading-relaxed text-[#c4cad4]">
                Seu pedido já está montado. Clique abaixo para abrir o WhatsApp da JA Games e concluir o pagamento e a entrega.
              </p>

              <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#05070b] p-3 text-xs leading-relaxed text-[#dce2eb]">
                {pendingMessage}
              </pre>

              <div className="flex flex-col gap-2">
                <a
                  href={pendingWhatsappUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#74ff00] px-4 py-3 text-sm font-bold text-[#071000] transition-colors hover:bg-[#8cff32]"
                >
                  Abrir WhatsApp da loja
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#f5f7fb] transition-colors hover:bg-white/[0.08]"
                >
                  {copied ? <Check className="h-4 w-4 text-[#74ff00]" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Mensagem copiada' : 'Copiar mensagem do pedido'}
                </button>

                <button
                  type="button"
                  onClick={resetCheckoutView}
                  className="cursor-pointer py-1.5 text-xs font-medium text-[#98a2b3] transition-colors hover:text-[#f5f7fb]"
                >
                  Voltar ao catálogo
                </button>
              </div>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center text-[#98a2b3]">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-[#74ff00]/80">
                <ShoppingCart className="h-7 w-7" />
              </div>
              <strong className="font-display text-lg font-semibold text-[#f5f7fb]">
                Seu carrinho está vazio
              </strong>
              <p className="mt-1 max-w-[260px] text-sm">
                Adicione os jogos que deseja comprar para montar seu pedido.
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#74ff00]/25 bg-[#74ff00]/[0.07] px-3 py-1.5 text-xs text-[#cfff9e]">
                <Tag className="h-3.5 w-3.5 text-[#74ff00]" />
                Acima de 3 jogos: <strong>20% OFF</strong> ({PROMO_COUPON_CODE})
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {!userSignedIn && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-[#c4cad4]">
                  <span>Entre com Google para salvar seu carrinho e pedidos.</span>
                  <button
                    type="button"
                    onClick={onRequestSignIn}
                    className="shrink-0 cursor-pointer font-semibold text-[#74ff00] hover:underline"
                  >
                    Entrar
                  </button>
                </div>
              )}

              {/* Automatic 20% discount progress banner */}
              <div
                className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                  discountEligible
                    ? 'border-[#74ff00]/40 bg-[#74ff00]/[0.1] text-[#e6ffd1]'
                    : 'border-white/10 bg-[#0b1018] text-[#c4cad4]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Tag className="h-3.5 w-3.5 shrink-0 text-[#74ff00]" />
                    {discountEligible ? (
                      <>Cupom {PROMO_COUPON_CODE} ativo · 20% OFF!</>
                    ) : (
                      <>
                        Adicione mais <strong className="text-[#74ff00]">{remainingForDiscount}</strong>{' '}
                        {remainingForDiscount === 1 ? 'jogo' : 'jogos'} para <strong className="text-[#f5f7fb]">20% OFF</strong>
                      </>
                    )}
                  </span>
                  {discountEligible && (
                    <span className="tabular-nums shrink-0 font-bold text-[#74ff00]">
                      -{formatBRL(discountAmount)}
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#74ff00] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                {!discountEligible && (
                  <p className="mt-1 text-[10px] text-[#98a2b3]">
                    Desconto automático acima de 3 jogos (4+ unidades) · Cupom{' '}
                    <span className="font-mono text-[#dce2eb]">{PROMO_COUPON_CODE}</span>
                  </p>
                )}
              </div>

              {entries.map((item) => (
                <div
                  key={item.gameId}
                  className="grid grid-cols-[58px_1fr_auto] items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0b1018] p-2.5"
                >
                  <div className="flex h-[70px] w-[58px] items-center justify-center overflow-hidden rounded-lg bg-[#111923]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Gamepad2 className="h-5 w-5 text-[#74ff00]/50" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <h4 className="truncate text-sm font-semibold text-[#f5f7fb]">{item.name}</h4>
                    <p className="tabular-nums text-[11px] text-[#98a2b3]">
                      {formatBRL(item.price)} por unidade
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onChangeQty(item.gameId, -1)}
                        aria-label={`Diminuir quantidade de ${item.name}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#111923] text-[#f5f7fb] transition-colors hover:border-[#74ff00]/50"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="tabular-nums min-w-[20px] text-center text-xs font-bold text-[#f5f7fb]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeQty(item.gameId, 1)}
                        aria-label={`Aumentar quantidade de ${item.name}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#111923] text-[#f5f7fb] transition-colors hover:border-[#74ff00]/50"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between self-stretch py-0.5 text-right">
                    <strong className="tabular-nums text-sm font-bold text-[#f5f7fb]">
                      {formatBRL(item.price * item.quantity)}
                    </strong>
                    <button
                      type="button"
                      onClick={() => onRemove(item.gameId)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-red-400 transition-colors hover:text-red-300"
                    >
                      <Trash2 className="h-3 w-3" />
                      Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {!isInResultScreen && (
          <div className="border-t border-white/[0.08] bg-[#070b11] px-5 py-4">
            {/* Coupon input */}
            {entries.length > 0 && (
              <div className="mb-3">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737d8d]" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value.toUpperCase());
                        if (couponFeedback) setCouponFeedback(null);
                      }}
                      placeholder={`Cupom (${PROMO_COUPON_CODE})`}
                      aria-label="Cupom de desconto"
                      maxLength={24}
                      className="h-9 w-full rounded-lg border border-white/10 bg-[#0b1018] pl-8 pr-3 font-mono text-xs uppercase text-[#f5f7fb] placeholder:font-sans placeholder:normal-case placeholder:text-[#667085] focus:border-[#74ff00]/60 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-9 cursor-pointer rounded-lg border border-white/15 bg-white/[0.05] px-3.5 text-xs font-semibold text-[#f5f7fb] transition-colors hover:border-[#74ff00]/50 hover:text-[#74ff00]"
                  >
                    Aplicar
                  </button>
                </form>
                {couponFeedback && (
                  <p
                    className={`mt-1.5 text-[11px] ${
                      couponFeedback.type === 'success'
                        ? 'text-[#74ff00]'
                        : couponFeedback.type === 'error'
                        ? 'text-red-300'
                        : 'text-[#98a2b3]'
                    }`}
                  >
                    {couponFeedback.text}
                  </p>
                )}
              </div>
            )}

            {checkoutError && (
              <p className="mb-3 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                {checkoutError}
              </p>
            )}

            <div className="mb-1 flex items-center justify-between text-xs text-[#98a2b3]">
              <span>Total de jogos</span>
              <strong className="tabular-nums text-sm font-semibold text-[#f5f7fb]">{totalQty}</strong>
            </div>

            {discountEligible && (
              <>
                <div className="mb-1 flex items-center justify-between text-xs text-[#98a2b3]">
                  <span>Subtotal</span>
                  <span className="tabular-nums line-through opacity-75">{formatBRL(subtotal)}</span>
                </div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#74ff00]">
                  <span>Desconto (20% · {PROMO_COUPON_CODE})</span>
                  <span className="tabular-nums">-{formatBRL(discountAmount)}</span>
                </div>
              </>
            )}

            <div className="mb-4 flex items-baseline justify-between text-[#f5f7fb]">
              <span className="text-sm font-medium">Total da compra</span>
              <strong className="tabular-nums font-display text-2xl font-bold text-[#74ff00]">
                {formatBRL(totalValue)}
              </strong>
            </div>

            <button
              type="button"
              disabled={entries.length === 0 || saving}
              onClick={handleCheckout}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#74ff00] px-4 py-3 text-sm font-bold text-[#071000] transition-all hover:bg-[#8cff32] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {saving ? 'Preparando pedido...' : 'Finalizar pedido no WhatsApp'}
              {!saving && <ArrowRight className="h-4 w-4" />}
            </button>

            <button
              type="button"
              disabled={entries.length === 0}
              onClick={onClear}
              className="mt-2 w-full cursor-pointer py-1.5 text-xs font-medium text-[#98a2b3] transition-colors hover:text-[#f5f7fb] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Limpar carrinho
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
