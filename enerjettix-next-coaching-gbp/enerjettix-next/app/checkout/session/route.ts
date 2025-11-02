
import Stripe from 'stripe';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function POST(req: Request){
  const { priceId } = await req.json();
  const key = process.env.STRIPE_SECRET_KEY;
  const base = process.env.NEXT_PUBLIC_BASE_URL;
  if(!key || !base){
    return Response.json({ ok:false, error:'Missing Stripe env', url: null });
  }
  const uid = cookies().get('ener_uid')?.value as string | undefined;
  if(!uid) return Response.json({ ok:false, error:'No user' }, { status:400 });

  const user = await prisma.user.upsert({ where: { id: uid }, update: {}, create: { id: uid }});
  const plan = await prisma.plan.findUnique({ where: { stripePriceId: priceId }});
  if(!plan) return Response.json({ ok:false, error:'Plan not found' }, { status:404 });

  const stripe = new Stripe(key, { apiVersion: '2024-06-20' });
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: base + '/?checkout=success',
    cancel_url: base + '/checkout?canceled=1',
    client_reference_id: user.id
  });

  await prisma.membership.upsert({
    where: { userId: user.id },
    update: { planId: plan.id, status:'incomplete' },
    create: { userId: user.id, planId: plan.id, status:'incomplete' }
  });

  return Response.json({ ok:true, url: session.url });
}
