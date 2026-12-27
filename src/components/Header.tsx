import { useState } from 'react';
import { LogOut, Package, Settings, ShoppingCart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onOpenAdmin: () => void;
  onOpenRequestTab: () => void;
}

export function Header({
  cartCount,
  onOpenCart,
  onOpenOrders,
  onOpenAdmin,
  onOpenRequestTab,
}: HeaderProps) {
  const { user, isAdmin, authLoading, signInWithGoogle, signOutUser } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#05070b]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-[min(1200px,92%)] items-center justify-between gap-6">
        {/* Zone 1: Brand mark */}
        <a
          href="#inicio"
          aria-label="JA Games"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
        >
          <img
            src="/assets/aistudio/Mascote_Gamer_JA_Neon_d79cbfec.png"
            alt="JA Games"
            referrerPolicy="no-referrer"
            className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(116,255,0,0.35)]"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#f5f7fb]">
            JA Games
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#c8ced8] md:flex">
          <a href="#jogos" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#74ff00]">
            Jogos
          </a>
          <button
            type="button"
            onClick={onOpenRequestTab}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#74ff00]"
          >
            Pedir jogo
          </button>
          <a href="#como-funciona" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#74ff00]">
            Como funciona
          </a>
          <a href="#atendimento" className="whitespace-nowrap shrink-0 transition-colors hover:text-[#74ff00]">
            Atendimento
          </a>
          {user && (
            <button
              type="button"
              onClick={onOpenOrders}
              className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#74ff00]"
            >
              Meus pedidos
            </button>
          )}
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="cursor-pointer whitespace-nowrap shrink-0 font-semibold text-[#74ff00] transition-opacity hover:opacity-85"
            >
              Painel
            </button>
          )}
        </nav>

        {/* Zone 3: Auth + Cart */}
        <div className="flex shrink-0 items-center gap-2.5">
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 text-xs font-semibold text-[#f5f7fb] transition-colors hover:border-[#74ff00]/45"
                aria-expanded={menuOpen}
                aria-label="Menu da conta"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#74ff00]/20 text-[11px] font-bold text-[#74ff00]">
                    {(user.displayName || user.email || 'U')[0].toUpperCase()}
                  </span>
                )}
                <span className="hidden max-w-[110px] truncate sm:inline">
                  {user.displayName?.split(' ')[0] || 'Conta'}
                </span>
              </button>

              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-xl border border-white/10 bg-[#0b1018] shadow-2xl">
                    <div className="border-b border-white/[0.08] px-4 py-3">
                      <p className="truncate text-sm font-semibold text-[#f5f7fb]">
                        {user.displayName || 'Cliente'}
                      </p>
                      <p className="truncate text-[11px] text-[#98a2b3]">{user.email}</p>
                    </div>
                    <div className="p-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenOrders();
                        }}
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#dce2eb] hover:bg-white/[0.06]"
                      >
                        <Package className="h-4 w-4 text-[#74ff00]" />
                        Meus pedidos
                      </button>
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => {
                            setMenuOpen(false);
                            onOpenAdmin();
                          }}
                          className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#dce2eb] hover:bg-white/[0.06]"
                        >
                          <Settings className="h-4 w-4 text-[#74ff00]" />
                          Painel Admin
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={async () => {
                          setMenuOpen(false);
                          await signOutUser();
                        }}
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10"
                      >
                        <LogOut className="h-4 w-4" />
                        Sair da conta
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              type="button"
              disabled={authLoading}
              onClick={signInWithGoogle}
              className="inline-flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-xs font-semibold text-[#f5f7fb] transition-colors hover:border-[#74ff00]/50 hover:bg-white/[0.08] disabled:opacity-60"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span className="hidden sm:inline">{authLoading ? 'Entrando...' : 'Entrar com Google'}</span>
              <span className="sm:hidden">Entrar</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Abrir carrinho"
            className="inline-flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#74ff00] px-3.5 text-sm font-bold text-[#071000] transition-colors hover:bg-[#8cff32]"
          >
            <ShoppingCart className="h-4 w-4 shrink-0" strokeWidth={2.3} />
            <span className="hidden sm:inline">Carrinho</span>
            <span className="tabular-nums inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#071000] px-1.5 text-xs font-bold text-[#74ff00]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
