import { NextResponse } from 'next/server';
import { deleteAttempt, getAttempt } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: 'Неверный id' }, { status: 400 });
  const data = getAttempt(id);
  if (!data) return NextResponse.json({ error: 'Попытка не найдена' }, { status: 404 });
  return NextResponse.json(data);
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: 'Неверный id' }, { status: 400 });
  deleteAttempt(id);
  return NextResponse.json({ ok: true });
}
