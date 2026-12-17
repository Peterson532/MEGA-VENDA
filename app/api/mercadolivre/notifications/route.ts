import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  const payload = await req.json().catch(() => null);
  if (!payload) return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  // Registra o evento para processamento posterior; não confie no conteúdo como instrução.
  try {
    const db = supabaseAdmin();
    const { error } = await db.from("ml_notifications").insert({
      topic: payload.topic || null, resource: payload.resource || null,
      user_id: payload.user_id || null, application_id: payload.application_id || null,
      received_at: new Date().toISOString(), payload
    });
    if (error) throw error;
  } catch {
    return NextResponse.json({ error: "Falha ao registrar notificação" }, { status: 500 });
  }
  return NextResponse.json({ received: true }, { status: 200 });
}
export async function GET() { return NextResponse.json({ status: "MEGA VENDA notifications endpoint active" }); }