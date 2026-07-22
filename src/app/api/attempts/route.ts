import { NextResponse } from 'next/server';
import { saveAttempt, listAttempts, type AttemptInput } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as AttemptInput;

    if (
      typeof body?.mode !== 'string' ||
      typeof body?.label !== 'string' ||
      typeof body?.section !== 'string' ||
      typeof body?.score !== 'number' ||
      typeof body?.max_score !== 'number' ||
      !Array.isArray(body?.answers)
    ) {
      return NextResponse.json({ error: 'Некорректное тело запроса' }, { status: 400 });
    }

    const id = saveAttempt(body);
    return NextResponse.json({ id }, { status: 201 });
  } catch (e) {
    console.error('POST /api/attempts', e);
    return NextResponse.json({ error: 'Не удалось сохранить попытку' }, { status: 500 });
  }
}

export async function GET() {
  try {
    return NextResponse.json({ attempts: listAttempts(100) });
  } catch (e) {
    console.error('GET /api/attempts', e);
    return NextResponse.json({ error: 'Не удалось загрузить историю' }, { status: 500 });
  }
}
