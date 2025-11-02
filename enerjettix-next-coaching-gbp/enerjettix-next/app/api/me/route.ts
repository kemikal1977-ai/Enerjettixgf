
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function GET(){
  const uid = cookies().get('ener_uid')?.value as string | undefined;
  if(!uid) return Response.json({ ok:false, error:'no user' }, { status: 400 });
  let user = await prisma.user.findUnique({ where: { id: uid } });
  if(!user){
    user = await prisma.user.create({ data: { id: uid }});
  }
  const membership = await prisma.membership.findUnique({ where: { userId: user.id }, include: { plan: true }});
  return Response.json({ ok:true, user, membership });
}
