import Link from 'next/link';
import { Lock, MessageCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { PLANS } from '@/app/lib/plans';

// Lo que ve en "Pedidos" un vendedor cuyo plan no incluye el tablero. Los pedidos se guardan igual.
export default function OrdersLocked({ savedCount }) {
  const { go } = PLANS;
  const phone = (process.env.CONTACT_WHATSAPP || '').replace(/[^0-9]/g, '');
  const href = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(`Hola, quiero el Plan ${go.label} de TiendaTap`)}` : null;

  return (
    <section className="mt-4 flex flex-col items-center gap-4 rounded-3xl border-2 border-[var(--border)] bg-[var(--card)] p-6 text-center sm:p-10">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
        <Lock className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="max-w-md space-y-1">
        <h2 className="m-0 text-xl font-extrabold">Organiza tus pedidos con Plan {go.label}</h2>
        <p className="m-0 text-sm text-[var(--muted)]">
          Tus pedidos te siguen llegando por WhatsApp. Con Plan {go.label} (${go.priceMxn} MXN al mes) los
          ves en un tablero y marcas en qué va cada uno.
        </p>
        {savedCount > 0 && (
          <p className="m-0 text-sm font-bold">
            {savedCount === 1 ? 'Tienes 1 pedido guardado.' : `Tienes ${savedCount} pedidos guardados.`}
          </p>
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {href && (
          <Button asChild size="lg">
            <a href={href} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" /> Quiero el Plan {go.label}
            </a>
          </Button>
        )}
        <Button asChild size="lg" variant="ghost">
          <Link href="/planes">Ver planes</Link>
        </Button>
      </div>
    </section>
  );
}
