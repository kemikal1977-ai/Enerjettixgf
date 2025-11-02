
import { NextRequest } from 'next/server';
import Stripe from 'stripe';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest){
  const sig = req.headers.get('stripe-signature');
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const key = process.env.STRIPE_SECRET_KEY;
  if(!sig || !secret || !key){
    return new Response('Missing Stripe env vars', { status: 400 });
  }
  const stripe = new Stripe(key, { apiVersion: '2024-06-20' });
  const text = await req.text();
  let event;
  try{
    event = stripe.webhooks.constructEvent(text, sig, secret);
  }catch(err:any){
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  if(event.type === 'checkout.session.completed'){
    const s = event.data.object as Stripe.Checkout.Session;
    const userId = (s.client_reference_id || '') as string;
    if (userId) {
      await prisma.membership.update({
        where: { userId },
        data: { status: 'active', stripeCustomerId: s.customer as string ?? null, stripeSubId: s.subscription as string ?? null }
      }).catch(()=>{});
    }
  }
  if(event.type === 'customer.subscription.deleted'){
    const sub = event.data.object as Stripe.Subscription;
    const cust = sub.customer as string;
    await prisma.membership.updateMany({ where: { stripeCustomerId: cust }, data: { status: 'canceled' } });
  }

  return new Response('ok');
}
