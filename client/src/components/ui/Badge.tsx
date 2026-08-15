import React from 'react';

type BadgeVariant = 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray' | 'cyan';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  icon?: React.ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  blue: 'bg-brand-500/20 text-brand-300 border border-brand-500/30',
  green: 'bg-green-500/20 text-green-300 border border-green-500/30',
  yellow: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
  red: 'bg-red-500/20 text-red-300 border border-red-500/30',
  purple: 'bg-purple-500/20 text-purple-300 border border-purple-500/30',
  gray: 'bg-dark-600/50 text-dark-300 border border-dark-500/30',
  cyan: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'blue',
  className = '',
  icon,
}) => {
  return (
    <span
      className={`
        inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
