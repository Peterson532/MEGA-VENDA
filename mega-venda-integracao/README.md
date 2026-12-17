# MEGA VENDA — integração Mercado Livre

## O que este projeto já prepara
- Vitrine premium responsiva.
- Início do OAuth Authorization Code com PKCE S256.
- Callback OAuth com validação de `state`.
- Armazenamento de tokens no Supabase usando chave de servidor.
- Endpoint de recebimento de notificações.

## Antes de publicar
1. Crie um projeto no Supabase.
2. Execute `supabase-schema.sql` no SQL Editor.
3. Em Vercel > Project > Settings > Environment Variables, configure:
   - `MERCADOLIVRE_CLIENT_ID`
   - `MERCADOLIVRE_CLIENT_SECRET`
   - `MERCADOLIVRE_REDIRECT_URI` = `https://SEU-DOMINIO.vercel.app/api/auth/callback`
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (somente variável de servidor; nunca exponha ao navegador)
4. No cadastro do Mercado Livre, use a mesma URI de redirect.
5. URL de notificação: `https://SEU-DOMINIO.vercel.app/api/mercadolivre/notifications`
6. Faça deploy e teste OAuth.

## Importante
- Não envie Client Secret, tokens ou Supabase Service Role Key pelo chat.
- Este pacote prepara autorização e recebimento de notificações. A importação/listagem real dos anúncios e a rotina de refresh token ainda precisam ser implementadas e testadas antes de considerar a sincronização automática pronta.
- Para produção, implemente também validação da assinatura/origem de notificações conforme a documentação atual do Mercado Livre, idempotência e processamento em fila.
