
import Link from 'next/link';

const tiers = [
  { id: 'price_STANDARD_COACHING', name: 'Standard Coaching', price: '£49 / month', features: ['Personalised workout plan','Weekly text check-ins','Progress tracking'] },
  { id: 'price_PREMIUM_COACHING', name: 'Premium Coaching', price: '£99 / month', features: ['Custom workout + nutrition','Video form feedback','Bi-weekly live calls'] },
  { id: 'price_ELITE_MENTORSHIP', name: 'Elite Mentorship', price: '£199 / month', features: ['Full lifestyle program','1-on-1 calls with Nathan Wilkes','Priority feedback & accountability'] },
];

export default function Coaching(){
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-2">One-on-One Coaching Online</h1>
      <p className="text-muted max-w-3xl">
        Work directly with Nathan Wilkes of <strong>Wilkes Power Training</strong>. Get a plan that fits your life, video feedback,
        and elite accountability—anywhere you train.
      </p>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {tiers.map(t => (
          <article key={t.id} className="card">
            <h3 className="text-xl font-bold">{t.name}</h3>
            <p className="text-2xl font-extrabold mt-1">{t.price}</p>
            <ul className="list-disc list-inside text-muted my-2">
              {t.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <form action="/checkout/session" method="post" onSubmit={(e)=>{ e.preventDefault(); fetch('/checkout/session', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ priceId: t.id })}).then(r=>r.json()).then(d=>{ if(d.url) window.location.href=d.url; else alert('Set Stripe keys and price IDs to enable checkout.'); }); }}>
              <button className="btn text-sm" type="submit">Book Coaching</button>
            </form>
          </article>
        ))}
      </div>

      <div className="grid md:grid-cols-4 gap-3 mt-10">
        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg" style={{background:'var(--panel)'}}>
          <img src="/nathan-boxing.jpg" alt="Nathan training - boxing" className="w-full h-full object-cover"/>
        </div>
        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg" style={{background:'var(--panel)'}}>
          <img src="/nathan-flex.jpg" alt="Nathan training - flex" className="w-full h-full object-cover"/>
        </div>
        <div className="col-span-2 rounded-2xl border border-white/10 p-6 flex items-center justify-center relative" style={{background:'var(--panel)'}}>
          <img src="/wpt-logo.jpg" alt="Wilkes Power Training" className="opacity-60 max-w-[70%]" style={{ filter: 'drop-shadow(0 0 50px rgba(255,80,80,.35))' }}/>
        </div>
      </div>
    </section>
  );
}
