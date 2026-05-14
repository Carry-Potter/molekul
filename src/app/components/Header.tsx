import React from 'react';
import { Link, NavLink } from 'react-router';
import { ShoppingCart } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { cn } from './ui/utils';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'relative shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-all duration-200 sm:px-4 sm:text-sm',
    'outline-none focus-visible:ring-2 focus-visible:ring-[#E85D75]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
    isActive
      ? 'bg-white text-[#2D1B1E] shadow-[0_2px_12px_rgba(45,27,30,0.08)] ring-1 ring-[#E85D75]/20'
      : 'text-[#4a3238] hover:bg-white/55 hover:text-[#2D1B1E] active:scale-[0.98]',
  );

export const Header: React.FC = () => {
  const { cart } = useOrder();

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-50 w-full',
        'border-b border-white/40',
        'bg-gradient-to-r from-[#FFEBF1]/92 via-[#FFDCE8]/88 to-[#FFD0E0]/92',
        'shadow-[0_4px_24px_-4px_rgba(232,93,117,0.2),0_1px_0_rgba(255,255,255,0.65)_inset]',
        'backdrop-blur-2xl backdrop-saturate-150',
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
      />
      <div className="relative mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:h-16 sm:gap-5 sm:px-5">
        <Link
          to="/"
          className="group flex min-w-0 shrink-0 items-center gap-2.5 rounded-2xl py-1.5 pl-1 pr-2 outline-none transition-[transform,background-color] hover:bg-white/35 sm:gap-3 sm:pr-3"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/50 shadow-sm ring-1 ring-white/60 transition-transform group-hover:scale-[1.03] sm:h-10 sm:w-10">
            <img
              src="/logo-molekul.png"
              alt=""
              className="h-6 w-auto max-h-7 object-contain sm:h-7"
              decoding="async"
            />
          </span>
          <span className="min-w-0 text-left leading-tight">
            <span className="block font-bold tracking-tight text-[#2D1B1E] sm:text-lg">molekul</span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-[#8B6B6F] sm:block sm:text-[11px]">
              food & soul lab
            </span>
          </span>
        </Link>

        <nav
          className="scrollbar-hide flex min-w-0 flex-1 justify-center overflow-x-auto px-0 sm:px-2"
          aria-label="Glavna navigacija"
        >
          <div
            className={cn(
              'inline-flex items-center gap-0.5 rounded-full p-1',
              'border border-white/50 bg-white/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75)]',
              'backdrop-blur-sm',
            )}
          >
            <NavLink to="/meni" className={navLinkClass}>
              Meni
            </NavLink>
            <NavLink to="/o-nama" className={navLinkClass}>
              O nama
            </NavLink>
            <NavLink to="/kontakt" className={navLinkClass}>
              Kontakt
            </NavLink>
          </div>
        </nav>

        <Button
          asChild
          size="sm"
          className={cn(
            'h-9 shrink-0 gap-2 rounded-full border-0 px-3.5 font-semibold text-white sm:h-10 sm:px-5',
            'bg-gradient-to-b from-[#F06B82] to-[#E85D75]',
            'shadow-[0_2px_14px_rgba(232,93,117,0.45)]',
            'transition-[transform,box-shadow,background] duration-200',
            'hover:from-[#F3778C] hover:to-[#EC6780] hover:shadow-[0_4px_22px_rgba(232,93,117,0.5)]',
            'active:scale-[0.97]',
            'focus-visible:ring-2 focus-visible:ring-[#E85D75]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF0F3]',
          )}
        >
          <Link to="/korpa" className="relative inline-flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 sm:h-[1.05rem] sm:w-[1.05rem]" aria-hidden />
            <span className="hidden sm:inline">Korpa</span>
            {cart.length > 0 && (
              <Badge
                className={cn(
                  'absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center border-2 border-white p-0 px-0.5 text-[10px] font-bold text-white sm:-right-2 sm:-top-2',
                  'bg-[#2D1B1E] shadow-sm',
                )}
              >
                {cart.length > 99 ? '99+' : cart.length}
              </Badge>
            )}
          </Link>
        </Button>
      </div>
    </header>
  );
};
