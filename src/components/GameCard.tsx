import { ReactNode, useEffect, useState } from 'react';
import { Gamepad2, Plus, ShoppingCart } from 'lucide-react';
import { formatBRL, GameItem } from '../types/store';

interface GameCardProps {
  game: GameItem;
  fallbackImage?: string | null;
  cartQty: number;
  onAdd: (game: GameItem) => void;
  secondaryAction?: ReactNode;
}

export function GameCard({ game, fallbackImage, cartQty, onAdd, secondaryAction }: GameCardProps) {
  const [imgSrc, setImgSrc] = useState<string | null>(game.image || fallbackImage || null);

  useEffect(() => {
    setImgSrc(game.image || fallbackImage || null);
  }, [game.image, fallbackImage]);

  const handleImgError = () => {
    if (imgSrc && fallbackImage && imgSrc !== fallbackImage) {
      setImgSrc(fallbackImage);
    } else {
      setImgSrc(null);
    }
  };

  const showImage = Boolean(imgSrc);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[20px] border border-white/[0.08] bg-gradient-to-b from-[#0e1520] to-[#080b10] transition-all duration-200 hover:-translate-y-1 hover:border-[#74ff00]/35 hover:shadow-[0_20px_45px_rgba(0,0,0,0.38)]">
      <div className="relative h-[205px] w-full overflow-hidden bg-gradient-to-br from-[#142030] to-[#06090d]">
        {showImage ? (
          <img
            src={imgSrc!}
            alt={`Capa de ${game.name}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={handleImgError}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_center,rgba(116,255,0,0.14),transparent_65%)] px-4 text-center">
            <Gamepad2 className="h-11 w-11 text-[#74ff00]/55" strokeWidth={1.6} />
            <span className="text-xs font-medium text-[#98a2b3] line-clamp-1">{game.name}</span>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b10] via-[#080b10]/20 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute bottom-3 left-3.5 text-[11px] font-semibold tracking-wide text-[#f5f7fb]/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
          {game.categories[0]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-[18px]">
        <div className="mb-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-medium text-[#74ff00]/90">
          {game.categories.map((cat, idx) => (
            <span key={cat} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
              )}
              <span>{cat}</span>
            </span>
          ))}
        </div>

        <h3 className="font-display mb-1.5 line-clamp-2 min-h-[2.45rem] text-[19px] font-semibold leading-[1.22] text-[#f5f7fb]">
          {game.name}
        </h3>

        <p className="mb-4 line-clamp-2 min-h-[2.4rem] text-[13px] leading-relaxed text-[#98a2b3]">
          {game.desc}
        </p>

        <div className="mt-auto flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2 border-t border-white/[0.06] pt-3">
            <strong className="tabular-nums font-display text-[22px] font-bold tracking-tight text-[#74ff00]">
              {formatBRL(game.price)}
            </strong>
            <span className="tabular-nums text-[11px] font-medium text-[#98a2b3]">
              {cartQty > 0 ? `Preço unit. · ${cartQty} no carrinho` : 'Preço por jogo'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAdd(game)}
            className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#74ff00] ${
              cartQty > 0
                ? 'bg-[#b7ff80] text-[#071000] hover:bg-[#ccff9e]'
                : 'bg-[#74ff00] text-[#071000] shadow-[0_8px_22px_rgba(116,255,0,0.12)] hover:bg-[#8cff32] hover:shadow-[0_12px_28px_rgba(116,255,0,0.2)]'
            }`}
          >
            {cartQty > 0 ? (
              <>
                <Plus className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                <span className="whitespace-nowrap">Adicionar mais ({cartQty})</span>
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                <span className="whitespace-nowrap">Adicionar ao carrinho</span>
              </>
            )}
          </button>

          {secondaryAction}
        </div>
      </div>
    </article>
  );
}
