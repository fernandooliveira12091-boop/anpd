# Estudo ANPD 2027

Site de estudo para o concurso da ANPD (Cebraspe), cargo de Especialista em Regulação de Proteção de Dados, Direito. A prova está prevista para 18 de abril de 2027.

## O que tem

- Cronograma diário de 24/12/2026 até a prova, com revisões de 1, 7 e 30 dias
- 46 resumos por tema e mapa do edital
- Lei seca dirigida, com leitura diária e artigos em destaque
- 284 itens certo ou errado comentados e simulados com nota líquida
- 70 cartões de memória
- 12 temas de discursiva com espelho
- Painel de desempenho

## Como abrir

Baixe a pasta e abra `index.html` no navegador. Não há instalação nem etapa de build. Assim o site funciona sem login, com progresso só no navegador.

Para publicar no GitHub Pages: **Settings > Pages > Deploy from a branch > main > / (root)**.

## Login com vários usuários (Cloudflare Pages)

1. Em **Storage & Databases > D1**, crie um banco, por exemplo `anpd`.
2. No projeto Pages, em **Settings > Bindings**, adicione o banco com o nome de variável `DB`.
3. Em **Settings > Variables and Secrets**, adicione `CONVITE` como secret, com o código exigido no cadastro.
4. Publique de novo. As tabelas são criadas sozinhas no primeiro acesso.
5. Crie a sua conta primeiro: **a primeira conta criada é a administradora**.

Sem a ligação `DB`, o site continua abrindo sem login.

A senha é derivada no navegador (PBKDF2, 600 mil iterações) e o servidor guarda só um hash com sal. O login protege o progresso de cada pessoa. O conteúdo de estudo continua público, porque são arquivos estáticos.

Para testar: `npx wrangler pages dev . --d1 DB --binding CONVITE=teste`

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Estrutura e estilos |
| `conta.js` | Login, cadastro e tela Conta; carrega o `app.js` |
| `functions/api/[[rota]].js` | API de contas e progresso |
| `_headers` | Cabeçalhos de segurança da Cloudflare |
| `app.js` | Telas, treino, simulado, repetição espaçada e progresso |
| `conteudo-dados.js` | Resumos de proteção de dados, ECA Digital e Marco Civil |
| `conteudo-direito.js` | Resumos das demais matérias e cartões |
| `conteudo-extra.js` | Temas complementares e mapa do edital |
| `questoes.js` | Itens comentados e temas de discursiva |
| `cronograma.js` | Plano dia a dia |
| `leiseca.js` | Artigos, destaques e plano de leitura |

Os scripts dependem da ordem em que aparecem no `index.html`.

O progresso usa o identificador de cada item, formado pelo tema e pela posição na lista. Por isso, acrescente itens e cartões sempre no fim.

## Diferenças fora do Claude

- Sem o login configurado, o progresso fica salvo só no navegador usado.
- Os botões de IA, que criam itens e corrigem discursivas, não aparecem.

## Limites do conteúdo

- Os itens são autorais, no formato do Cebraspe. Não são questões de provas anteriores.
- Resumos e pontos de lei seca são paráfrases. Confira sempre o texto oficial.
- O selo "Mais cai" vem de levantamentos de questões. O selo "Aposta" é estimativa.
- Conteúdo escrito em dezembro de 2026. Leis, jurisprudência e datas do edital podem mudar.
