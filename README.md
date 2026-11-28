# ia.zurmely.com

Guia de IA em PT-BR, numa página só, pra uma amiga do Gabriel Zurmely que está começando (vibe/web coding, motion, design, produto e sistema de arquivos).

- HTML, CSS e JS puros, sem build. Funciona direto no GitHub Pages (`CNAME` = `ia.zurmely.com`, `.nojekyll` incluso).
- Conteúdo: Writer (`/workspace/ia-guide/conteudo.md`, versão final de 27/11/2026). Direção visual: Designer (`/workspace/ia-zurmely-brief/design-direction.md`).
- Ilustrações em `assets/img/` (originais 1200/1600px + versões 600/800px pra carregar mais leve; `og-hero.jpg` 1200×630 pro Open Graph).
- Logos em `assets/logos/` (SVG do Wikimedia Commons: Claude, ChatGPT, Gemini). O Grok Bot usa só o ponto na cor da marca + o nome.
- Miniaturas dos vídeos em `assets/video/` (salvas localmente; o iframe do YouTube só carrega no clique, via youtube-nocookie).

## Estrutura

```
index.html            página inteira (âncoras: #inicio, #comparativo, #videos,
                      #ferramentas, #comecando, #guia-*, #termos, #skills, #harness, #recursos, #fontes)
assets/css/style.css  estilos (Fraunces + Inter do Google Fonts)
assets/js/main.js     menu mobile, chips "O que você quer fazer?", bolinhas do carrossel,
                      filtro de recursos, copiar, abas, vídeos lite, reveal
CNAME, favicon.svg, favicon-32.png, apple-touch-icon.png
```

## Pendências

Nenhuma. O Writer mandou o texto final e tirou todos os `[PENDENTE]`, então o mecanismo de
pendências (`pendentes.js`) foi removido. Se aparecer algo pendente de novo, não publique o texto bruto.

## Regras de conteúdo que precisam continuar valendo

- Preços das IAs no comparativo, só em reais e só mensal: Claude Pro R$ 105, Grok Bot Premium R$ 160, ChatGPT Plus R$ 99,90, Gemini Google AI Pro R$ 96,99. Sem “aproximado”, “≈” ou dólar nessa seção.
- Notas de rodapé: `<sup class="fn"><a href="#fonte-N">` apontam pra lista numerada em `#fontes` (numeração do Writer).
- Motion: só fade + 16px de subida em 300ms, respeitando `prefers-reduced-motion`. Nada piscando (o Gabriel tem epilepsia).

## Rodar localmente

```
python3 -m http.server 8765
```

## Vídeos

Só vídeos oficiais dos canais Anthropic/Claude, OpenAI, Google DeepMind, Google Antigravity, Cursor e Grok. Miniaturas em `assets/video/`. O iframe só carrega no clique.

## Preços

Os preços mensais aparecem nos cards do comparativo. Logo abaixo deles tem uma dica: começa no plano mensal; se depois de um mês você não estiver usando, é só cancelar.
