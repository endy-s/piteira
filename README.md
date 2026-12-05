# Piteira — Site oficial

Site de página única da banda **Piteira** (tributo a Pitty, Florianópolis/SC).
Estático, sem build. Audiência: produtores/contratantes + fãs. **PT-BR.**

## Editar
Edite `index.html` (conteúdo), `styles.css` (visual) e `main.js` (menu/galeria).
`stageplot.py` gera `assets/stageplot.svg`. `rider.html` é o rider técnico (não indexado, `/rider`).
`presskit.html` é o press kit / material de divulgação (não indexado; logos ficam no Google Drive).
Sem build — basta salvar.

**Crédito de fotos:** as fotos originais dos membros são de @manufaverofoto; a do Pedro e as próximas são de @joao_azuos.
Ao trocar/adicionar fotos, manter o `.m-credit` (seção "Membros") de acordo.

**Agenda (`#agenda`):** um `<article class="show">` por show aberto ao público, pôster em `assets/shows/AAAA-MM-DD-nome.jpg`,
e um `<script type="application/ld+json">` com o `MusicEvent` logo abaixo (dados p/ o Google).
Tudo que tem `data-end` (card, aviso "Próximo show" no hero e o JSON-LD) some sozinho depois da data (`main.js`);
sem shows futuros, aparece o texto de "últimos palcos". Para um show novo: copiar o bloco, trocar dados/links e o `data-end`
(fim do show + folga), e atualizar o aviso do hero. Limpar do HTML os shows antigos de vez em quando.

## TODO (decididos em 2026-07, aguardando material/ação)
- **Depoimentos** — pedir 1 frase p/ Loud Fest, Haoma e Bar do Castelo; adicionar em "Ao Vivo" com faixa de números (shows/cidades).
- **Painel Cloudflare (sem código)**: ativar *Web Analytics* e o *managed robots.txt* (bloqueia crawlers de IA; NÃO criar robots.txt no repo — o gerenciado da Cloudflare sobrescreve na borda).

## Pré-visualizar localmente
    python3 -m http.server 8000
    # abra http://localhost:8000

## Marca
- Cores (`:root`): `--purple:#CA88F1` · `--green:#8cfa8c` · `--ink:#0b0a0d` · `--cream:#f3eef7` · `--plum:#1c1022`.
- Fontes: Playfair Display (títulos) + Inter (corpo). Nome da banda = logo (imagem).
