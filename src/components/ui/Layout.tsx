import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children?: React.ReactNode;
  className?: string;
  onClick?: any;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  className, 
  children, 
  ...props 
}: ButtonProps) {
  const variants = {
    primary: 'bg-slate-900 text-white shadow-xl shadow-slate-200 hover:bg-slate-800 hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-white text-slate-900 border border-slate-200 shadow-sm hover:bg-slate-50 hover:-translate-y-0.5',
    glass: 'glass text-slate-900 hover:bg-white/90',
    outline: 'bg-transparent border-2 border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(
        'rounded-full font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading}
      {...props}
    >
      {isLoading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </motion.button>
  );
}

export function GlassCard({ children, className, hover = true, ...props }: { children: React.ReactNode, className?: string, hover?: boolean, [key: string]: any }) {
  return (
    <div 
      className={cn(
        "glass rounded-3xl p-6 transition-all duration-500",
        hover && "hover:shadow-2xl hover:shadow-slate-200 hover:-translate-y-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
