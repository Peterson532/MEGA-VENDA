export default function Home() {
  return <main>
    <header><a className="logo" href="/">MEGA <span>VENDA</span></a><a className="nav" href="/api/auth/login">Conectar Mercado Livre</a></header>
    <section className="hero"><p className="eyebrow">ESCOLHAS INTELIGENTES. BOAS COMPRAS.</p><h1>Qualidade que<br/><em>faz a diferença.</em></h1><p>Uma vitrine virtual para descobrir produtos e comprar pelo Mercado Livre.</p><a className="cta" href="/api/auth/login">CONECTAR MINHA CONTA</a></section>
    <section className="products"><p className="eyebrow">INTEGRAÇÃO EM CONFIGURAÇÃO</p><h2>Seu catálogo começa aqui.</h2><p>Depois da autorização, vamos importar seus anúncios, imagens, preços e disponibilidade.</p></section>
    <footer>© MEGA VENDA</footer>
  </main>;
}