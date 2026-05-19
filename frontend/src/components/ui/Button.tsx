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
    'btn-beam relative bg-brand-600 text-white shadow-[0_8px_20px_-10px_rgba(46,99,171,0.55)] hover:bg-brand-700 active:bg-brand-800 disabled:opacity-50 disabled:cursor-not-allowed',
  secondary:
    'border border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--text-strong)] hover:border-brand-500/50 hover:bg-brand-500/[0.05] disabled:opacity-50',
  ghost:
    'text-[var(--text-body)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-strong)] disabled:opacity-50',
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
