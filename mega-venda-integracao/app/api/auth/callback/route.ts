import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
export const runtime = "nodejs";
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const expectedState = req.cookies.get("ml_oauth_state")?.value;
  const verifier = req.cookies.get("ml_code_verifier")?.value;
  if (!code || !state || !expectedState || state !== expectedState || !verifier) return NextResponse.json({ error: "Autorização inválida ou expirada. Tente conectar novamente." }, { status: 400 });
  const body = new URLSearchParams({
    grant_type: "authorization_code", client_id: process.env.MERCADOLIVRE_CLIENT_ID || "",
    client_secret: process.env.MERCADOLIVRE_CLIENT_SECRET || "", code,
    redirect_uri: process.env.MERCADOLIVRE_REDIRECT_URI || "", code_verifier: verifier
  });
  const tokenResponse = await fetch("https://api.mercadolibre.com/oauth/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
  const token = await tokenResponse.json();
  if (!tokenResponse.ok) return NextResponse.json({ error: "Mercado Livre não concluiu a autorização.", details: token }, { status: 502 });
  try {
    const db = supabaseAdmin();
    const { error } = await db.from("ml_connections").upsert({
      id: "primary", user_id: token.user_id, access_token: token.access_token,
      refresh_token: token.refresh_token, token_type: token.token_type,
      expires_at: new Date(Date.now() + token.expires_in * 1000).toISOString(),
      scope: token.scope || null, updated_at: new Date().toISOString()
    });
    if (error) throw error;
  } catch (e) {
    return NextResponse.json({ error: "Autorização recebida, mas não foi possível salvar com segurança. Verifique o Supabase.", details: String(e) }, { status: 500 });
  }
  const response = NextResponse.redirect(new URL("/?conectado=1", req.url));
  response.cookies.delete("ml_oauth_state"); response.cookies.delete("ml_code_verifier");
  return response;
}