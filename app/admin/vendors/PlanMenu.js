"use client";

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';
import { getPlan, defaultPlanExpiry, formatPlanExpiry } from '@/app/lib/plans';

const todayKey = () => defaultPlanExpiry('free'); // sin periodo: hoy como YYYY-MM-DD

// Un mes más desde el vencimiento actual si aún no vence; desde hoy si ya venció.
function renewalExpiry(current) {
  const today = todayKey();
  const base = current && current > today ? new Date(`${current}T00:00:00`) : new Date();
  return defaultPlanExpiry('go', base);
}

// Insignia de plan clicable en la tarjeta de la tienda: cambia el plan con un clic.
// `onSave(patch)` hace el PUT y devuelve el vendor actualizado (o lanza un Error).
export default function PlanMenu({ plan, expiresAt, onSave, disabled }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const current = getPlan(plan).key;
  const isGo = current === 'go';

  const options = [
    ...(current === 'max' ? [{ key: 'max', label: 'Max (anual, ya no se vende)', current: true }] : []),
    { key: 'free', label: 'Free', current: current === 'free', patch: { plan: 'free' }, confirm: 'Free pierde categorías y tablero de pedidos. ¿Pasar esta tienda a Free?' },
    { key: 'go', label: isGo ? 'Go (actual)' : 'Go (activar: vence en 1 mes)', current: isGo, patch: { plan: 'go', planExpiresAt: defaultPlanExpiry('go') } },
    ...(isGo ? [{ key: 'renew', label: 'Renovar +1 mes', patch: { plan: 'go', planExpiresAt: renewalExpiry(expiresAt) } }] : []),
  ];

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    rootRef.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus();
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const onMenuKeyDown = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = [...rootRef.current.querySelectorAll('[role="menuitem"]:not([disabled])')];
    const i = items.indexOf(document.activeElement);
    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
  };

  const choose = (option) => {
    if (option.current || !option.patch) return;
    if (option.confirm && !window.confirm(option.confirm)) return;
    close();
    onSave(option.patch);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Plan ${getPlan(plan).label}. Cambiar plan`}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className="hit cursor-pointer rounded-full border-none bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
      >
        <Badge variant="outline" className="gap-1">
          Plan {getPlan(plan).label} <ChevronDown aria-hidden="true" className="size-3" />
        </Badge>
      </button>
      {open && (
        <div
          role="menu"
          aria-label="Cambiar plan"
          onKeyDown={onMenuKeyDown}
          className="absolute left-0 top-full z-20 mt-1 grid min-w-56 gap-0.5 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--card)] p-1 shadow-lg"
        >
          {options.map((o) => (
            <button
              key={o.key}
              type="button"
              role="menuitem"
              disabled={o.current}
              onClick={() => choose(o)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-md border-none bg-transparent px-3 py-2 text-left text-sm font-bold text-[var(--text)] hover:bg-[var(--surface-strong)] focus-visible:bg-[var(--surface-strong)] focus-visible:outline-none disabled:cursor-default disabled:opacity-60 disabled:hover:bg-transparent"
            >
              {o.label}
              {o.current && <Check aria-hidden="true" className="size-4" />}
            </button>
          ))}
          {expiresAt && isGo && (
            <p className="m-0 px-3 py-1 text-xs text-[var(--muted)]">Vence el {formatPlanExpiry(expiresAt)}</p>
          )}
        </div>
      )}
    </div>
  );
}
