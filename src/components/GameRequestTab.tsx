import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Headphones,
  MessageCircle,
  Send,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { createGameRequestInFirestore } from '../lib/storeService';
import {
  formatBRL,
  GAME_REQUEST_PLATFORMS,
  GameRequestPlatform,
} from '../types/store';

interface GameRequestTabProps {
  initialGameName?: string;
  user: User | null;
  whatsapp: string;
  whatsappDisplay: string;
  basePrice: number;
  onRequestSignIn: () => void;
}

export function GameRequestTab({
  initialGameName = '',
  user,
  whatsapp,
  whatsappDisplay,
  basePrice,
  onRequestSignIn,
}: GameRequestTabProps) {
  const [gameName, setGameName] = useState(initialGameName);
  const [platform, setPlatform] = useState<GameRequestPlatform>('Steam');
  const [customerName, setCustomerName] = useState(user?.displayName || '');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    message: string;
    whatsappUrl: string;
    savedToDb: boolean;
    protocol?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialGameName) {
      setGameName(initialGameName);
    }
  }, [initialGameName]);

  useEffect(() => {
    if (user?.displayName && !customerName) {
      setCustomerName(user.displayName);
    }
  }, [user, customerName]);

  const buildSupportMessage = (protocol?: string) => {
    const lines = [
      'Olá, suporte JA Games!',
      protocol ? `Solicitação de jogo #${protocol}` : 'Não encontrei um jogo na lista e gostaria de encomendar:',
      '',
      `Jogo: ${gameName.trim()}`,
      `Plataforma: ${platform}`,
      customerName.trim() ? `Meu nome: ${customerName.trim()}` : '',
      notes.trim() ? `Observações: ${notes.trim()}` : '',
      '',
      'Podem verificar a disponibilidade e como posso comprar?',
    ].filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '');
    return lines.join('\n').trim();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gameName.trim()) {
      setErrorMsg('Informe o nome do jogo que você procura.');
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    let savedToDb = false;
    let protocol: string | undefined;

    try {
      if (user && user.emailVerified) {
        const record = await createGameRequestInFirestore(user, {
          customerName: customerName.trim() || user.displayName || 'Cliente',
          gameName: gameName.trim(),
          platform,
          notes: notes.trim(),
        });
        savedToDb = true;
        protocol = record.id.slice(-6).toUpperCase();
      }
    } catch {
      // Do not block WhatsApp support flow if DB save fails
    } finally {
      const message = buildSupportMessage(protocol);
      const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
      setSubmittedData({ message, whatsappUrl, savedToDb, protocol });
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(submittedData.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const directSupportUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    'Olá, suporte JA Games! Não encontrei o jogo que procuro na lista e gostaria de consultar disponibilidade.'
  )}`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr]">
      {/* Request Form Card */}
      <div className="rounded-[24px] border border-white/[0.08] bg-gradient-to-b from-[#0e1520] to-[#080b10] p-6 sm:p-8">
        <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#74ff00]">
          SUPORTE E ENCOMENDAS
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#f5f7fb] sm:text-3xl">
          Não encontrou seu jogo na lista?
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#98a2b3]">
          Preencha os dados do jogo abaixo e fale diretamente com o nosso suporte para verificar a
          disponibilidade e concluir sua compra pelo WhatsApp.
        </p>

        {submittedData ? (
          <div className="mt-6 rounded-2xl border border-[#74ff00]/30 bg-[#0b1410] p-5">
            <div className="mb-2 flex items-center gap-2.5 text-[#74ff00]">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <h3 className="font-display text-lg font-bold text-[#f5f7fb]">
                {submittedData.protocol
                  ? `Solicitação #${submittedData.protocol} registrada`
                  : 'Mensagem pronta para o suporte'}
              </h3>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-[#c4cad4]">
              {submittedData.savedToDb
                ? 'Sua solicitação foi enviada para o painel do suporte. Clique no botão abaixo para abrir a conversa no WhatsApp e agilizar seu atendimento.'
                : 'Clique abaixo para abrir o WhatsApp com os dados do jogo já preenchidos e falar direto com nossa equipe.'}
            </p>

            <pre className="mb-4 whitespace-pre-wrap rounded-xl border border-white/10 bg-[#05070b] p-3.5 font-sans text-xs leading-relaxed text-[#dce2eb]">
              {submittedData.message}
            </pre>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={submittedData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#74ff00] px-5 py-3 text-sm font-bold text-[#071000] transition-colors hover:bg-[#8cff32]"
              >
                Chamar suporte no WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#f5f7fb] hover:bg-white/[0.08]"
              >
                {copied ? <Check className="h-4 w-4 text-[#74ff00]" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copiado' : 'Copiar'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmittedData(null);
                setGameName('');
                setNotes('');
              }}
              className="mt-4 cursor-pointer text-xs font-medium text-[#98a2b3] hover:text-[#f5f7fb]"
            >
              Solicitar outro jogo
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {!user && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-[#c4cad4]">
                <span>Entre com sua conta Google para registrar sua solicitação no sistema.</span>
                <button
                  type="button"
                  onClick={onRequestSignIn}
                  className="cursor-pointer font-semibold text-[#74ff00] hover:underline"
                >
                  Entrar com Google
                </button>
              </div>
            )}

            {errorMsg && (
              <p className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
                {errorMsg}
              </p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="req-game-name" className="mb-1.5 block text-xs font-semibold text-[#dce2eb]">
                  Nome do jogo *
                </label>
                <input
                  id="req-game-name"
                  required
                  maxLength={120}
                  value={gameName}
                  onChange={(e) => setGameName(e.target.value)}
                  placeholder="Ex: Grand Theft Auto VI, Alan Wake, Ghost of Tsushima..."
                  className="min-h-[46px] w-full rounded-xl border border-white/10 bg-[#05070b] px-4 text-sm text-[#f5f7fb] placeholder:text-[#98a2b3] outline-none transition-colors focus:border-[#74ff00]/60"
                />
              </div>

              <div>
                <label htmlFor="req-platform" className="mb-1.5 block text-xs font-semibold text-[#dce2eb]">
                  Plataforma / Loja
                </label>
                <select
                  id="req-platform"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as GameRequestPlatform)}
                  className="min-h-[46px] w-full cursor-pointer rounded-xl border border-white/10 bg-[#05070b] px-3.5 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                >
                  {GAME_REQUEST_PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="req-customer" className="mb-1.5 block text-xs font-semibold text-[#dce2eb]">
                  Seu nome
                </label>
                <input
                  id="req-customer"
                  maxLength={100}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Como devemos te chamar?"
                  className="min-h-[46px] w-full rounded-xl border border-white/10 bg-[#05070b] px-4 text-sm text-[#f5f7fb] placeholder:text-[#98a2b3] outline-none transition-colors focus:border-[#74ff00]/60"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="req-notes" className="mb-1.5 block text-xs font-semibold text-[#dce2eb]">
                  Detalhes adicionais (opcional)
                </label>
                <textarea
                  id="req-notes"
                  rows={3}
                  maxLength={500}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Edição Deluxe, com DLCs, versão de lançamento..."
                  className="w-full rounded-xl border border-white/10 bg-[#05070b] px-4 py-3 text-sm text-[#f5f7fb] placeholder:text-[#98a2b3] outline-none transition-colors focus:border-[#74ff00]/60"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#74ff00] px-6 py-3 text-sm font-bold text-[#071000] transition-colors hover:bg-[#8cff32] disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Enviando solicitação...' : 'Pedir jogo ao suporte'}
            </button>
          </form>
        )}
      </div>

      {/* Support Info Sidebar */}
      <aside className="flex flex-col justify-between gap-6 rounded-[24px] border border-[#74ff00]/20 bg-gradient-to-br from-[#0b1410] to-[#080d14] p-6 sm:p-7">
        <div>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#74ff00]/25 bg-[#74ff00]/10 text-[#74ff00]">
            <Headphones className="h-6 w-6" />
          </div>
          <h3 className="font-display text-xl font-bold text-[#f5f7fb]">
            Atendimento direto
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#98a2b3]">
            Nossa equipe confirma se o título desejado está disponível e te envia as orientações
            completas de pagamento e entrega pelo WhatsApp.
          </p>

          <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 text-xs text-[#c4cad4]">
            <div className="flex items-start gap-3">
              <span className="font-display tabular-nums font-bold text-[#74ff00]">01</span>
              <span>Envie o nome exato do jogo e a plataforma desejada.</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-display tabular-nums font-bold text-[#74ff00]">02</span>
              <span>Nosso suporte verifica a disponibilidade e confirma o valor.</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-display tabular-nums font-bold text-[#74ff00]">03</span>
              <span>Finalize sua compra com segurança direto no WhatsApp.</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-5">
          <p className="tabular-nums text-xs text-[#98a2b3]">
            Preço base do catálogo:{' '}
            <strong className="font-semibold text-[#74ff00]">{formatBRL(basePrice)}</strong>
          </p>
          <p className="tabular-nums mt-1 text-xs text-[#98a2b3]">
            WhatsApp: <strong className="font-semibold text-[#f5f7fb]">{whatsappDisplay}</strong>
          </p>
          <a
            href={directSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-[#f5f7fb] transition-colors hover:border-[#74ff00]/50 hover:text-[#74ff00]"
          >
            <MessageCircle className="h-4 w-4" />
            Abrir chat direto no WhatsApp
          </a>
        </div>
      </aside>
    </div>
  );
}
