# Estudo ANPD 2027

Site de estudo para o concurso da ANPD (Cebraspe), cargo de Especialista em Regulação de Proteção de Dados, Direito. A prova está prevista para 18 de abril de 2027.

## O que tem

- Cronograma diário de 24/12/2026 até a prova, com revisões de 1, 7 e 30 dias
- Plano refeito pelos dias e horas de cada usuário, novo ou antigo, com volta ao plano original
- 46 temas em até três níveis: aula completa, resumo estratégico e revisão rápida, com critério de domínio
- Jurisprudência conferida, com fonte e itens próprios
- Lei seca dirigida, com leitura diária e artigos em destaque
- 1.450 itens certo ou errado comentados e simulados com nota líquida
- Leitura guiada do texto das leis, no ritmo escolhido
- Aplicativo no celular, com uso sem internet e envio do progresso quando a conexão volta
- Evolução semanal por matéria, com tempo médio por item
- Replanejamento de tarefas atrasadas e caderno de erros com motivo e anotação
- 70 cartões de memória
- 12 temas de discursiva com espelho
- Painel de desempenho

## Como abrir

Baixe a pasta e abra `site/index.html` no navegador. Assim o site funciona sem login, com progresso só no navegador.

## Publicação (Cloudflare Workers)

O projeto é um Worker chamado `anpd`, com os arquivos estáticos da pasta `site/` e uma API de contas em `/api/*`. A configuração fica no `wrangler.jsonc`.

- **Ramo `main`:** cada envio roda `npx wrangler deploy` e atualiza o site no ar.
- **Outros ramos:** cada envio roda `npx wrangler preview` e gera uma prévia. O bloco `previews` fica vazio de propósito: a prévia não recebe o banco de produção e abre sem login.

O domínio personalizado é mantido no painel, em **Domains**. O arquivo não declara `routes`, e por isso a publicação não mexe nele.

### Ativar o login pela primeira vez

1. Junte o código à `main` e espere a publicação terminar. O painel só aceita secrets depois que o Worker tem código. Até o passo 2, ninguém consegue criar conta.
2. No Worker, em **Settings > Variables and secrets**, crie `CONVITE` com o tipo **Secret** e publique. Ele é o código exigido no cadastro. Nunca o escreva no repositório.
3. Abra o site e crie a sua conta antes de passar o convite: **a primeira conta criada é a administradora**.

As tabelas são criadas sozinhas no primeiro acesso à API. As próximas publicações mantêm o secret.

A senha é derivada no navegador (PBKDF2, 600 mil iterações) e o servidor guarda só um hash com sal. O usuário entra nessa derivação, por isso trocá-lo na tela Conta pede a senha e grava uma chave nova. O login protege o progresso de cada pessoa. O conteúdo de estudo continua público, porque são arquivos estáticos.

### Testar no computador

Crie um arquivo `.dev.vars`, que o Git ignora, com um convite só de teste:

```
CONVITE=teste-local
```

Depois rode `npx wrangler dev`. O banco usado é local, separado do real. Não use `--remote`.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `wrangler.jsonc` | Configuração do Worker |
| `worker.js` | Entrada: envia `/api/*` para a API, monta o `sw.js` e entrega os arquivos |
| `api.js` | API de contas e progresso |
| `site/index.html` | Estrutura das telas, navegação e ícones Lucide |
| `site/estilo.css` | Design system: cores, tipografia, componentes, navegação e estilos de cada tela |
| `site/conta.js` | Login, cadastro e tela Conta; carrega o `app.js` |
| `site/app.js` | Telas, treino, simulado, repetição espaçada e progresso |
| `site/conteudo-dados.js` | Resumos de proteção de dados, ECA Digital e Marco Civil |
| `site/conteudo-direito.js` | Resumos das demais matérias e cartões |
| `site/conteudo-extra.js` | Temas complementares e mapa do edital |
| `site/questoes.js` | Itens comentados e temas de discursiva |
| `site/questoes-2.js` | Segundo lote de itens e textos de apoio de Português |
| `site/cronograma.js` | Plano dia a dia |
| `site/rotina.js` | Monta o plano a partir dos dias e horas de cada conta. Sem rotina gravada, vale `cronograma.js` |
| `site/aulas.js` | Aulas completas, por tema |
| `site/jurisprudencia.js` | Julgados, com fonte e situação |
| `site/questoes-3.js` | Itens difíceis, com casos concretos |
| `site/questoes-4.js` | Português com textos longos originais |
| `site/questoes-5.js` | Itens difíceis de Administrativo e Constitucional |
| `site/questoes-6.js` | Itens difíceis de Dados, ECA Digital, Marco Civil, Regulação e Ética |
| `site/discursivas.js` | 12 temas novos (24 no total), espelho por tópico, resposta-modelo e fundamentos |
| `site/edital.js` | Matriz do edital por subtópico, complementos das aulas e itens das lacunas |
| `site/provas.js` | Provas anteriores do Cebraspe, da FGV e do IADES: links oficiais, gabarito definitivo e tema de cada item. Enunciado só quando o caderno autoriza a reprodução. |
| `site/recorte.js` | Recorta as questões do dia a partir do PDF oficial que a pessoa escolhe. O arquivo fica só no navegador (IndexedDB) e nunca vai ao servidor. |
| `site/pdf/` | Leitor pdf.js 3.11.174, da Mozilla, licença Apache 2.0. |
| `site/aulas-2.js` | Aulas completas de Português |
| `site/aulas-3.js` | Aulas de Administrativo e Constitucional, segunda parte |
| `site/aulas-4.js`, `site/aulas-5.js` | Aulas dos demais temas |
| `site/textos-lei.js` | Texto das normas nos trechos do plano, usado na leitura guiada |
| `site/leiseca.js` | Artigos, destaques e plano de leitura |
| `site/instala.js` | Instalação no celular, aviso de conexão e de versão nova |
| `site/sw.js` | Cópia do site no aparelho para uso sem internet |
| `site/app.webmanifest`, `site/icones/` | Nome, cores e ícones do aplicativo |
| `site/fontes/` | Fontes Inter e Space Grotesk, com a licença |
| `site/_headers` | Cabeçalhos de segurança dos arquivos estáticos |

Só a pasta `site/` vai para a internet como arquivo.

Os scripts dependem da ordem em que aparecem no `site/index.html`.

O progresso usa o identificador de cada item, formado pelo tema e pela posição na lista. Por isso, acrescente itens e cartões sempre no fim.

## Diferenças fora do Claude

- Sem o login configurado, o progresso fica salvo só no navegador usado.
- Os botões de IA, que criam itens e corrigem discursivas, não aparecem.

## Limites do conteúdo

- Os itens são autorais, no formato do Cebraspe. Não são questões de provas anteriores.
- Resumos e pontos de lei seca são paráfrases. Confira sempre o texto oficial.
- O selo "Mais cai" vem de levantamentos de questões. O selo "Aposta" é estimativa.
- Conteúdo escrito em dezembro de 2026. Leis, jurisprudência e datas do edital podem mudar.

## Auditoria dos itens (28/12/2026)

Os 832 itens da primeira versão foram relidos um a um: 183 foram reescritos no mesmo lugar (a posição do item é a chave do progresso) e 10 tiveram o gabarito alterado junto com o enunciado. Critérios: exigir aplicação da regra a um caso, retirar respostas óbvias, reduzir palavras que entregam o gabarito e citar o fundamento.

## Tela de questões

O bloco do dia, as provas anteriores, o treino e os simulados mostram uma questão por vez, com as mesmas peças em `app.js` (`qTopo`, `qId`, `qOps`, `qPe`): tempo com pausa, progresso, riscar alternativa, botão Responder e mapa para revisar. As questões que dependem de um PDF ainda não escolhido no aparelho ficam no fim do bloco.

## Mapas mentais

`site/mapas.js` (Proteção de dados e o formato) e os arquivos `mapas-eca`, `-dig`, `-adm`, `-reg`, `-con` e `-por` (com Ética) trazem uma folha por tema, e `site/mapas-icones.js` só as ilustrações usadas (Fluent Emoji, da Microsoft, licença MIT). A letra é a Shantell Sans (SIL OFL). Tema sem entrada em `MAPAS` não aparece na aba. O conteúdo resume as aulas e cita a fonte no rodapé. A impressão sai em uma página A4, com o gabarito à mostra. As folhas extras (`mapas-extra.js`) cobrem subtópicos do edital que não couberam no mapa do tema. O verso (`mapas-verso.js`) traz prioridade, trocas típicas e até seis itens curtos de `Q`, escolhidos por `mpItens`; essas respostas não entram no desempenho. Frente e verso saem em duas páginas A4.
