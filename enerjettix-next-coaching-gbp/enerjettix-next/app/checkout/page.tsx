
'use client';
import { useState } from 'react';

const plans = [
  {id:'price_STANDARD_COACHING', name:'Standard Coaching', price:'£49/mo', desc:'Personalised plan • Weekly check-ins'},
  {id:'price_PREMIUM_COACHING', name:'Premium Coaching', price:'£99/mo', desc:'Plan + nutrition • Video feedback'},
  {id:'price_ELITE_MENTORSHIP', name:'Elite Mentorship', price:'£199/mo', desc:'Full lifestyle program • 1-on-1 calls'},
];

export default function Checkout(){
  const [loading, setLoading] = useState<string | null>(null);
  async function buy(priceId:string){
    try{
      setLoading(priceId);
      const res = await fetch('/checkout/session', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ priceId }) });
      const data = await res.json();
      if(data.url){ window.location.href = data.url; } else alert('Demo mode: set Stripe keys and price IDs.');
    } finally { setLoading(null); }
  }
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-2">Join Coaching</h1>
      <p className="text-muted mb-4">Wired for Stripe Checkout. Add your keys & price IDs to enable.</p>
      <div className="grid md:grid-cols-3 gap-4">
        {plans.map(p=> (
          <div key={p.id} className="card">
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="text-2xl font-extrabold">{p.price}</p>
            <p className="text-muted mb-3">{p.desc}</p>
            <button className="btn text-sm disabled:opacity-60" disabled={!!loading} onClick={()=>buy(p.id)}>
              {loading===p.id ? 'Starting…' : 'Buy with Stripe'}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
