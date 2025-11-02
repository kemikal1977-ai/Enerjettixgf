
'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function HomePage(){
  const [h, setH] = useState<number | ''>('');
  const [w, setW] = useState<number | ''>('');
  const [msg, setMsg] = useState('');
  function calc(e: React.FormEvent){
    e.preventDefault();
    if(!h || !w) return;
    const m = Number(h)/100;
    const bmi = Number(w)/(m*m);
    let cat = 'Normal';
    if(bmi<18.5) cat='Underweight';
    else if(bmi<25) cat='Normal';
    else if(bmi<30) cat='Overweight';
    else cat='Obese';
    const low=(18.5*m*m).toFixed(1);
    const high=(24.9*m*m).toFixed(1);
    setMsg(`BMI: ${bmi.toFixed(1)} (${cat}). Normal range target: ${low}–${high} kg.`);
  }

  return (
    <>
      <section className="relative overflow-hidden pt-10 md:pt-16">
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img src="/wpt-logo.jpg" alt="Wilkes Power Training" className="opacity-35 blur-[2px] scale-110 md:scale-125" style={{ filter: 'drop-shadow(0 0 60px rgba(255,80,80,.35))' }} />
        </div>
        <div className="container grid md:grid-cols-[1.3fr_.7fr] gap-7 items-center relative">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Unleash Your Potential — Train with Nathan!</h1>
            <p className="text-muted mt-2">Personal training and elite coaching to push beyond limits.</p>
            <div className="flex gap-3 mt-4 flex-wrap">
              <Link href="/coaching" className="btn">Start Coaching Online</Link>
              <Link href="/checkout" className="btn btn-ghost">Join Enerjettix</Link>
            </div>
            <ul className="flex gap-4 text-muted mt-4">
              <li>Personalised plans</li>
              <li>Video feedback</li>
              <li>Accountability & results</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg" style={{background:'var(--panel)'}}>
              <img src="/nathan-boxing.jpg" alt="Nathan training - boxing" className="w-full h-full object-cover"/>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg" style={{background:'var(--panel)'}}>
              <img src="/nathan-flex.jpg" alt="Nathan training - flex" className="w-full h-full object-cover"/>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-2">Train with Nathan!</h2>
          <p className="text-muted">Nathan Wilkes of Wilkes Power Training</p>
          <p className="text-muted mt-2 max-w-3xl">
            Nathan Wilkes brings power, passion, and precision to every session. As the force behind
            <strong> Wilkes Power Training</strong>, he blends science-backed methods with relentless motivation to help
            you reach peak strength, confidence, and form.
          </p>
          <div className="flex gap-3 mt-4 flex-wrap">
            <Link href="/coaching" className="btn">Book a Session</Link>
            <Link href="/checkout" className="btn btn-ghost">Join Enerjettix</Link>
          </div>
        </div>
      </section>

      <section id="bmi" className="mt-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-2">Quick BMI & Target Zone</h2>
          <form onSubmit={calc} className="flex gap-3 flex-wrap">
            <label className="flex flex-col gap-1">
              Height (cm)
              <input value={h} onChange={e=>setH(e.target.value?Number(e.target.value):'')} type="number" min={80} max={250} className="rounded-xl px-3 py-2 bg-[var(--panel)] border border-white/10" />
            </label>
            <label className="flex flex-col gap-1">
              Weight (kg)
              <input value={w} onChange={e=>setW(e.target.value?Number(e.target.value):'')} type="number" min={20} max={250} className="rounded-xl px-3 py-2 bg-[var(--panel)] border border-white/10" />
            </label>
            <button className="btn">Calculate</button>
          </form>
          {msg && <p className="text-muted mt-2">{msg}</p>}
        </div>
      </section>
    </>
  )
}
