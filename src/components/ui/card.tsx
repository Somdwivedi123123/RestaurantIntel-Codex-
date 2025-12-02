import { ReactNode } from 'react';

interface CardProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  actions?: ReactNode;
}

export function Card({ title, description, children, actions }: CardProps) {
  return (
    <div className="section relative overflow-hidden">
      <div className="absolute inset-0 grid-glow" aria-hidden />
      <div className="relative p-6 sm:p-8 space-y-4">
        {(title || actions) && (
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              {title && <h3 className="text-lg font-semibold text-slate-50">{title}</h3>}
              {description && <p className="text-sm text-slate-300 leading-relaxed">{description}</p>}
            </div>
            {actions && <div className="shrink-0">{actions}</div>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export function Stat({ label, value, trend }: { label: string; value: string; trend?: string }) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-slate-400">{label}</p>
      <div className="flex items-center gap-2">
        <p className="text-2xl font-semibold text-slate-50">{value}</p>
        {trend && <span className="badge border-emerald-500/30 text-emerald-200">{trend}</span>}
      </div>
    </div>
  );
}
