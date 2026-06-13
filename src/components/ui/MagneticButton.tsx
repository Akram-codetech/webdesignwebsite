import { type ReactNode, type HTMLAttributes } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';

interface MagneticButtonProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  strength?: number;
  variant?: 'primary' | 'outline' | 'quiet';
  href?: string;
  onClick?: () => void;
}

export default function MagneticButton({
  children,
  strength = 0.3,
  variant = 'primary',
  href,
  onClick,
  className = '',
  ...rest
}: MagneticButtonProps) {
  const { ref, handleMouseMove, handleMouseLeave } = useMagnetic(strength);

  const baseClasses =
    'relative inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3.5 font-heading text-sm font-bold tracking-[-0.01em] cursor-pointer overflow-hidden group transition-all duration-300 will-change-transform';

  const variantClasses =
    variant === 'primary'
      ? 'bg-[linear-gradient(135deg,#111827,#3157d5_58%,#6f59d9)] text-white shadow-[0_16px_34px_rgba(49,87,213,0.22)] hover:shadow-[0_22px_52px_rgba(49,87,213,0.3)] hover:-translate-y-0.5'
      : variant === 'outline'
        ? 'border border-slate-200/90 bg-white/85 text-text-primary shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_12px_28px_rgba(17,24,39,0.06)] hover:border-neon-blue/30 hover:bg-white hover:shadow-[0_16px_40px_rgba(17,24,39,0.1)] hover:-translate-y-0.5'
        : 'text-text-primary hover:text-neon-blue';

  const inner = (
    <>
      {/* Shimmer overlay */}
      <span className="absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
      <span className="relative z-10">{children}</span>
    </>
  );

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...rest}
    >
      {href ? (
        <a href={href} className="absolute inset-0 z-20 rounded-full" onClick={onClick} aria-label={typeof children === 'string' ? children : undefined} />
      ) : onClick ? (
        <button onClick={onClick} className="absolute inset-0 z-20 cursor-pointer rounded-full" />
      ) : null}
      {inner}
    </div>
  );
}
