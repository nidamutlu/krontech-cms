import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: boolean;
  children: ReactNode;
  className?: string;
}

interface ButtonAsButton extends BaseProps, Omit<ComponentProps<'button'>, 'className' | 'children'> {
  href?: undefined;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  type?: never;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

const variantStyles: Record<Variant, string> = {
  primary:
    'btn-beam relative bg-gradient-to-b from-brand-400 to-brand-500 text-ink-950 shadow-glow-brand ring-1 ring-inset ring-white/30 hover:from-brand-300 hover:to-brand-400 hover:shadow-[0_0_100px_-12px_rgba(34,211,238,0.65)] active:from-brand-500 active:to-brand-600 disabled:opacity-50 disabled:cursor-not-allowed',
  secondary:
    'border border-white/[0.10] bg-white/[0.03] text-white backdrop-blur-sm hover:border-brand-400/40 hover:bg-brand-400/[0.06] hover:text-white disabled:opacity-50',
  ghost:
    'text-ink-200 hover:bg-white/[0.04] hover:text-white disabled:opacity-50',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', icon = false, children, className } = props;
  const cls = clsx(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300',
    sizeStyles[size],
    variantStyles[variant],
    className,
  );
  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {icon && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
      </span>
    </>
  );

  if ('href' in props && props.href) {
    return (
      <Link href={props.href} className={clsx('group', cls)}>
        {content}
      </Link>
    );
  }

  const { variant: _v, size: _s, icon: _i, children: _c, className: _cn, href: _h, ...rest } =
    props as ButtonAsButton;
  return (
    <button className={clsx('group', cls)} {...rest}>
      {content}
    </button>
  );
}
