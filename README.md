# GibsonUIX

Site pessoal estático do GibsonUIX sobre código, runtime e hardware. Reúne apresentação, base técnica, projetos, blog com leitor integrado e registro de alterações em português e inglês. A interface segue o Material Design 3 e é feita à mão em HTML, CSS e JavaScript, sem CDN, fonte externa, biblioteca, framework ou etapa de build.

O padrão é o tema AMOLED (fundo preto `#000000`) com destaque Vermelho. O painel de configurações troca o tema entre escuro e claro, oferece nove cores fixas e três temas sazonais automáticos, além do idioma.

## Páginas

| Página | O que tem |
| --- | --- |
| `index.html` | Início: apresentação, base técnica, primeiros projetos e posts, contato e painel de configurações. |
| `blog.html` | Todos os posts, com busca por palavra, filtros por categoria, contador e leitor de artigos. |
| `projetos.html` | Todos os projetos, com estatísticas, filtros de status, progresso e links. |
| `changelog.html` | Registro de versões do site, com data, tipo e lista de mudanças. |

A home mostra até 4 posts e 3 projetos; as páginas dedicadas mostram as listas completas.

## Destaques

- Tema AMOLED e tema claro, com nove cores de destaque. Vermelho é o padrão.
- Temas sazonais automáticos para Halloween, Natal e Ano Novo, com paleta e animação próprias nas datas.
- Painel de configurações acessível por teclado.
- Textos e conteúdo em português e inglês, com detecção do idioma do sistema na primeira visita e escolha manual salva no navegador.
- Posts, projetos e changelog mantidos em dados bilíngues em `js/data/content.js`.
- Blog com busca que ignora acentos, filtros, tempo de leitura calculado e leitor em `<dialog>` com progresso, tags, cópia de link e de código e deep link `#post-<id>`.
- Sem CDN, fonte externa, biblioteca ou etapa de build: abre direto por `file://` e funciona no GitHub Pages.

## Tecnologias

HTML5, CSS com tokens do Material Design 3, JavaScript em estilo ES5 dentro de IIFEs e SVG inline para os ícones. O conteúdo é renderizado no navegador com `createElement` e `textContent` a partir de `window.GibsonContent`.

## Como iniciar

Abra `index.html` no navegador. Para servir localmente:

```bash
python -m http.server 8080
```

Depois acesse `http://localhost:8080`. No GitHub Pages não há passo de build: basta enviar os arquivos e ativar o Pages.

## Estrutura

```text
GibsonUIX/
├── index.html · blog.html · projetos.html · changelog.html
├── README.md
├── LICENSE
├── LICENSE-CONTEUDO.md
├── THIRD_PARTY.md          # créditos e licenças de ícones de terceiros
├── assets/
│   └── favicon.svg
├── styles/                 # tokens, base, componentes, páginas, conteúdo, reveal e temas sazonais
└── js/
    ├── core/               # i18n, tema, reveal, clipboard, snackbar, ripple e partículas sazonais
    ├── data/content.js     # projetos, posts e changelog
    ├── hub.js              # renderização do hub, filtros, busca, leitor e changelog
    └── app.js              # painel de configurações, cópia do Discord e top bar
```

## Como editar

- **Posts, projetos e changelog:** edite os arrays em `js/data/content.js`.
- **Textos da interface e traduções:** edite `MESSAGES.pt` e `MESSAGES.en` em `js/core/i18n.js` e mantenha o texto estático em português igual nas páginas HTML.
- **Cores, tema padrão e datas sazonais:** edite `js/core/theme.js`, `styles/tokens.css` e os itens do painel nas quatro páginas.
- **Contatos:** ficam na seção `#contato` de `index.html`.
- **Ícones:** cada página tem o próprio sprite SVG; os nomes usados pelo hub ficam em `js/hub.js`.

## Acessibilidade e comportamento

O site usa HTML semântico, foco visível, navegação por teclado no painel e no leitor, rótulos ARIA traduzidos e respeito a `prefers-reduced-motion`. O leitor prende o foco enquanto aberto e o devolve ao fechar. Sem JavaScript, as seções dinâmicas mostram um aviso e o restante da página continua legível em português.

## Licença

O projeto usa duas licenças:

- **Código** (HTML, CSS e JavaScript): [MIT](LICENSE). Pode usar, copiar, modificar e distribuir, inclusive comercialmente, mantendo o aviso de copyright.
- **Conteúdo autoral** (textos dos posts, descrições de projetos, changelog e imagens ou ilustrações originais): [CC BY-NC-SA 4.0](LICENSE-CONTEUDO.md). Pode compartilhar e adaptar para fins não comerciais, com atribuição ao GibsonUIX e sob a mesma licença.

O nome GibsonUIX e a identidade visual do site não estão incluídos nessas licenças para usos que sugiram endosso, patrocínio ou autoria. Marcas e nomes de terceiros citados no conteúdo pertencem aos seus respectivos donos.

Ícones de terceiros usados nas páginas (Material Icons e ícones de marca do Discord, Telegram e Mastodon) têm créditos e licenças próprias em [THIRD_PARTY.md](THIRD_PARTY.md) e não são relicenciados pela MIT nem pela CC BY-NC-SA 4.0.
