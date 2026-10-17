'use client';
import { ReactNode, CSSProperties } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  'aria-label'?: string;
}

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  disabled,
  className = '',
  style,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const btnClass = `btn ${variant === 'primary' ? 'p' : ''} ${className}`.trim();

  if (href) {
    return (
      <a href={href} style={style} className={btnClass} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={btnClass}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
