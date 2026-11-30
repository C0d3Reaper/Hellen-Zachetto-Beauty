# Hellen-Zachetto-Beauty
Site responsivo e catálogo digital interativo para o Studio Hellen Zachetto Beauty (Mauá - SP), com filtros de procedimentos, simulador de valores, comparador Antes &amp; Depois e pré-agendamento direto pelo WhatsApp.

## Estrutura

```
index.html          o site (conteúdo, catálogo e preços ficam no <script> no fim do arquivo: SERVICES e CATEGORIES)
css/site.css        CSS pronto, gerado a partir de src/tailwind.css (não edite à mão)
src/tailwind.css    estilos próprios do site
tailwind.config.js  cores, fontes e sombras da marca
img/                fotos em WebP (ver img/LEIA-ME.md)
404.html, favicon.svg, robots.txt, sitemap.xml
_headers            cache e segurança no Cloudflare Pages
```

## Publicar no Cloudflare Pages

Workers e Pages → Criar → aba **Pages** → Conectar ao Git → este repositório.
- Framework preset: **None**
- Build command: *(vazio)*
- Build output directory: *(vazio)* ou `/`

Cada commit na `main` publica sozinho. Não precisa de build no Cloudflare porque o `css/site.css` já vai pronto.

## Quando mudar classes do Tailwind no HTML

O site não usa mais o Tailwind pelo CDN (que deixava o site lento e mostrava aviso no console). Se você usar uma classe nova no `index.html`, gere o CSS de novo:

```
npm install     # só na primeira vez
npm run css
```

e suba o `css/site.css` junto. Mudar só texto ou preço não precisa disso.

## Fotos

- Foto principal: `img/hero.webp`
- Retrato da Hellen: `img/hellen.webp`
- Antes/depois: `img/galeria/volume-wispy-antes.webp` e `-depois.webp` (o mesmo para `volume-zachetto` e `brow-lamination`)
- Prévia do link: `img/og-capa.jpg`

Enquanto a foto não existir, o desenho provisório continua no lugar. Detalhes em `img/LEIA-ME.md`.

## Antes de publicar: procure por `PREENCHER`

`grep -rn PREENCHER --exclude-dir=node_modules .` lista o que falta (principalmente o domínio).

## Medição

Toda mensagem que sai do site começa com "Vim pelo site" e termina com um código da parte do site onde a cliente clicou: `[s-inicio]`, `[s-catalogo]`, `[s-antes-depois]`, `[s-sobre]`, `[s-header]`, `[s-flutuante]`, `[s-rodape]`. Contando essas mensagens no WhatsApp dá para saber quantos agendamentos o site trouxe e qual botão funciona melhor.

## Nota do Google automática

`functions/api/avaliacoes.js` é uma Pages Function: o Cloudflare a publica sozinho, sem build. Ela consulta a Places API (New), guarda a resposta por 24h e o site mostra a nota e a quantidade de avaliações com link para o Google. Sem configuração, ou com menos de 5 avaliações (`MIN_AVALIACOES` no index.html), a nota simplesmente não aparece.

Para ativar:
1. Google Cloud Console: crie um projeto, ative o faturamento e a **Places API (New)**.
2. Crie uma chave de API e restrinja-a só à Places API (New).
3. Em Cotas, limite a Places API a umas 100 requisições por dia (trava contra cobrança surpresa).
4. Descubra o Place ID do perfil (Place ID Finder do Google).
5. Cloudflare Pages → Settings → Variables and Secrets: `GOOGLE_PLACES_API_KEY` (Secret) e `GOOGLE_PLACE_ID`. Faça um novo deploy.

O cache só funciona no domínio próprio. No `*.pages.dev`, cada visita consulta o Google, por isso ative depois de ligar o domínio.
