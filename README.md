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
_headers            cache e segurança no Cloudflare
wrangler.jsonc      configuração do Worker (o que publicar)
worker/index.js     rota /api/avaliacoes; o resto são os arquivos estáticos
.assetsignore       arquivos que não ficam públicos
```

## Publicar no Cloudflare

O projeto está criado como **Worker com arquivos estáticos** (Trabalhadores e Páginas → hellen-zachetto-beauty).
- Comando de construção: *(nenhum)*
- Comando de implantação: `npx wrangler deploy`
- Diretório raiz: `/`

O `wrangler.jsonc` diz o que publicar: os arquivos da raiz viram o site, `worker/index.js` responde `/api/avaliacoes`, e o `.assetsignore` impede que arquivos internos (package.json, src/, functions/, README...) fiquem públicos. Cada commit na `main` publica sozinho.

Testar no computador igual ao Cloudflare: `npm install` e depois `npx wrangler dev`.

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

`functions/api/avaliacoes.js` tem a lógica; `worker/index.js` a expõe em `/api/avaliacoes`. Ela consulta a Places API (New), guarda a resposta por 24h e o site mostra a nota e a quantidade de avaliações com link para o Google. Sem configuração, ou com menos de 5 avaliações (`MIN_AVALIACOES` no index.html), a nota simplesmente não aparece.

Para ativar:
1. Google Cloud Console: crie um projeto, ative o faturamento e a **Places API (New)**.
2. Crie uma chave de API e restrinja-a só à Places API (New).
3. Em Cotas, limite a Places API a umas 100 requisições por dia (trava contra cobrança surpresa).
4. Descubra o Place ID do perfil (Place ID Finder do Google).
5. No Worker: Configurações → Variáveis e segredos: `GOOGLE_PLACES_API_KEY` (segredo) e `GOOGLE_PLACE_ID`.

O cache só funciona no domínio próprio. No endereço `*.workers.dev`, cada visita consulta o Google, por isso ative depois de ligar o domínio.
