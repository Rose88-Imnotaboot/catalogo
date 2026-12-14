"use client";

import { useState } from 'react';
import * as F from '@/app/lib/form-styles';
import { PLANS, planExpires, defaultPlanExpiry } from '@/app/lib/plans';

export default function PlanSelect({ plan, expiresAt, onChange }) {
  const [initial] = useState({ plan, expiresAt });
  // Max ya no se vende: solo aparece en las tiendas que ya lo tienen.
  const options = Object.values(PLANS).filter((p) => !p.legacy || p.key === initial.plan);
  const monthly = PLANS[plan]?.billingMonths === 1;

  const handlePlanChange = (nextPlan) => {
    // Al cambiar de plan se propone un periodo desde hoy; volver al original recupera su fecha.
    let nextExpiry = '';
    if (planExpires(nextPlan)) {
      nextExpiry = (nextPlan === initial.plan && initial.expiresAt) || defaultPlanExpiry(nextPlan);
    }
    onChange({ plan: nextPlan, expiresAt: nextExpiry });
  };

  return (
    <div className="grid gap-3">
      <div className={F.field}>
        <label htmlFor="vendor-plan" className={F.label}>Plan</label>
        <select id="vendor-plan" name="plan" className={F.select} value={plan} onChange={(e) => handlePlanChange(e.target.value)}>
          {options.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}
        </select>
        <p className={F.hint}>
          Free: 10 productos, sin categorías ni tablero de pedidos. Go: sin límites y con tablero de pedidos.
        </p>
      </div>
      {planExpires(plan) && (
        <div className={F.field}>
          <label htmlFor="vendor-plan-expires" className={F.label}>Vence el</label>
          <input
            id="vendor-plan-expires"
            name="planExpiresAt"
            type="date"
            className={F.input}
            value={expiresAt}
            onChange={(e) => onChange({ plan, expiresAt: e.target.value })}
            required
          />
          <p className={F.hint}>{monthly ? 'Suscripción mensual. Por defecto, un mes a partir de hoy.' : 'Suscripción anual. Por defecto, un año a partir de hoy.'}</p>
        </div>
      )}
    </div>
  );
}
