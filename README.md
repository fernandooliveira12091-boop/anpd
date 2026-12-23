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

Baixe a pasta e abra `index.html` no navegador. Não há instalação nem etapa de build.

Para publicar no GitHub Pages: **Settings > Pages > Deploy from a branch > main > / (root)**.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Estrutura e estilos |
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

- O progresso fica salvo só no navegador usado, sem sincronizar entre aparelhos.
- Os botões de IA, que criam itens e corrigem discursivas, não aparecem.

## Limites do conteúdo

- Os itens são autorais, no formato do Cebraspe. Não são questões de provas anteriores.
- Resumos e pontos de lei seca são paráfrases. Confira sempre o texto oficial.
- O selo "Mais cai" vem de levantamentos de questões. O selo "Aposta" é estimativa.
- Conteúdo escrito em dezembro de 2026. Leis, jurisprudência e datas do edital podem mudar.
