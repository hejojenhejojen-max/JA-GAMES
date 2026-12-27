import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Package, X } from 'lucide-react';
import { fetchOrderItems, fetchUserOrders } from '../lib/storeService';
import { formatBRL, OrderLineItem, OrderRecord } from '../types/store';

interface OrdersModalProps {
  open: boolean;
  onClose: () => void;
  userId: string;
  whatsapp: string;
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pendente: { label: 'Pendente', color: 'text-amber-300' },
  confirmado: { label: 'Confirmado', color: 'text-[#1da1ff]' },
  entregue: { label: 'Entregue', color: 'text-[#74ff00]' },
  cancelado: { label: 'Cancelado', color: 'text-red-400' },
};

export function OrdersModal({ open, onClose, userId, whatsapp }: OrdersModalProps) {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [itemsByOrder, setItemsByOrder] = useState<Record<string, OrderLineItem[]>>({});

  useEffect(() => {
    if (!open || !userId) return;
    let active = true;
    setLoading(true);
    setError(null);
    fetchUserOrders(userId)
      .then((list) => {
        if (active) setOrders(list);
      })
      .catch(() => {
        if (active) setError('Não foi possível carregar seu histórico de pedidos.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, userId]);

  const toggleExpand = async (orderId: string) => {
    if (expandedId === orderId) {
      setExpandedId(null);
      return;
    }
    setExpandedId(orderId);
    if (!itemsByOrder[orderId]) {
      try {
        const items = await fetchOrderItems(orderId);
        setItemsByOrder((prev) => ({ ...prev, [orderId]: items }));
      } catch {
        // Fallback silently to itemsSummary
      }
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Meus pedidos">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#080d14] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#74ff00]">MINHA CONTA</p>
            <h2 className="font-display text-xl font-bold text-[#f5f7fb]">Meus pedidos</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar pedidos"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#f5f7fb] hover:border-[#74ff00]/50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <p className="py-12 text-center text-sm text-[#98a2b3]">Carregando seus pedidos...</p>
          ) : error ? (
            <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">{error}</p>
          ) : orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center text-[#98a2b3]">
              <Package className="mb-3 h-10 w-10 text-[#74ff00]/50" />
              <p className="font-display text-base font-semibold text-[#f5f7fb]">Nenhum pedido ainda</p>
              <p className="mt-1 text-xs">Quando você finalizar uma compra pelo carrinho, ela aparecerá aqui.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {orders.map((ord) => {
                const statusInfo = STATUS_LABELS[ord.status] || STATUS_LABELS.pendente;
                const isExpanded = expandedId === ord.id;
                const dateStr = new Date(ord.createdAtMs).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });
                const waText = `Olá, JA Games! Referente ao meu pedido #${ord.id.slice(-6).toUpperCase()}:\n\n${ord.itemsSummary}\n\nTotal: ${formatBRL(ord.totalValue)}`;
                const waUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(waText)}`;

                return (
                  <div
                    key={ord.id}
                    className="rounded-xl border border-white/[0.08] bg-[#0b1018] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#98a2b3]">
                          <span className="font-mono font-semibold text-[#f5f7fb]">
                            #{ord.id.slice(-6).toUpperCase()}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{dateStr}</span>
                          <span aria-hidden="true">·</span>
                          <span className={`font-semibold ${statusInfo.color}`}>{statusInfo.label}</span>
                        </div>
                        <p className="tabular-nums mt-1 text-sm font-bold text-[#74ff00]">
                          {formatBRL(ord.totalValue)}{' '}
                          <span className="text-xs font-normal text-[#98a2b3]">
                            ({ord.totalQty} {ord.totalQty === 1 ? 'jogo' : 'jogos'})
                            {ord.paymentMethod ? ` · ${ord.paymentMethod.toUpperCase()}` : ''}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[#f5f7fb] transition-colors hover:border-[#74ff00]/50 hover:text-[#74ff00]"
                        >
                          WhatsApp
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => toggleExpand(ord.id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium text-[#c4cad4] hover:text-[#f5f7fb]"
                        >
                          Detalhes
                          {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-3 border-t border-white/[0.06] pt-3 text-xs text-[#c4cad4]">
                        {itemsByOrder[ord.id] && itemsByOrder[ord.id].length > 0 ? (
                          <ul className="space-y-1.5">
                            {itemsByOrder[ord.id].map((line) => (
                              <li key={line.gameId} className="flex items-center justify-between gap-2">
                                <span>
                                  {line.name} <span className="text-[#98a2b3]">×{line.quantity}</span>
                                </span>
                                <span className="tabular-nums font-semibold text-[#f5f7fb]">
                                  {formatBRL(line.subtotal)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <pre className="whitespace-pre-wrap font-sans leading-relaxed">{ord.itemsSummary}</pre>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
