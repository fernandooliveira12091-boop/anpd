// Matriz do edital, cargo 2 (Direito): cada subtópico e o tema que o atende. Uma linha por subtópico: texto|temas.
const EDITAL=`#Língua Portuguesa (básicos)
1 Compreensão e interpretação de textos|por1
2 Tipos e gêneros textuais|por4 por1
3 Ortografia oficial|por4
4.1 Coesão: referência, substituição, repetição e conectores|por1
4.2 Tempos e modos verbais|por4 por1
5.1 Classes de palavras|por4
5.2 Coordenação entre orações e termos|por4
5.3 Subordinação entre orações e termos|por4
5.4 Pontuação|por2
5.5 Concordância verbal e nominal|por2
5.6 Regência verbal e nominal|por2
5.7 Crase|por2
5.8 Colocação dos pronomes átonos|por2
6.1 Significação das palavras|por4 por1
6.2 Substituição de palavras e trechos|por1
6.3 Reorganização de orações e períodos|por1 por2
6.4 Reescrita em diferentes gêneros e níveis de formalidade|por1 por3
7.1 Aspectos gerais da redação oficial|por3
7.2 Finalidade dos expedientes oficiais|por3
7.3 e 7.4 Linguagem e formato adequados ao documento|por3
#Ética pública e responsabilidade (básicos)
1 e 1.1 Decreto 1.171/1994: interesse público, deveres e conflito entre valores|eti
2 e 2.1 Lei 8.112/1990: imparcialidade, probidade, obediência e uso de recursos|eti adm4
3.1 Conflito de interesses: Lei 12.813/2013, arts. 3º a 5º, 8º e 10|eti
3.2 Impedimento e suspeição: Lei 9.784/1999, arts. 18 a 21|adm5 eti
#Regulação e agências reguladoras (básicos)
1.1 Pressupostos, objetivos e instrumentos da regulação|reg1
1.2 Externalidades, bens públicos, informação assimétrica e barreiras de entrada|reg1
1.3 Falhas de governo, desregulação e re-regulação|reg1
2 Lei 13.848/2019|reg2
3 Governança regulatória|reg4 reg3
4 Intervenções e estratégias regulatórias|reg4 reg3
5 Agenda regulatória, participação e controle social|reg4 reg2
6 Ferramentas de planejamento regulatório|reg4 reg2
7 Monitoramento e revisão da agenda|reg4
8 Avaliação de resultado regulatório|reg3
9 Regulação responsiva|reg3
10 Histórico, conceito, características e controle das agências|reg4 reg2
11.1 Estrutura jurídica e funções das agências federais|reg2 reg4
11.2 Autonomia e poder normativo|reg4 reg2
12.1 Dados e inteligência artificial na regulação|reg4
12.2 Riscos das novas tecnologias no setor público|reg4 dig
13 LINDB, arts. 20 a 30|reg3
14 Lei 13.874/2019|reg3
#Direito Administrativo (básicos)
1.1 Conceito, fontes e regime jurídico|adm1
1.2 e 5.2 Princípios expressos e implícitos|adm1
2.1 Ato: requisitos, atributos, classificação e espécies|adm2 adm8
2.2 Cassação, anulação, revogação e convalidação|adm2
2.3 Decadência administrativa|adm2
3.1 Lei 8.112/1990|adm4
3.2 Agentes públicos na Constituição|adm9 con4
4.1 Poderes hierárquico, disciplinar, regulamentar e de polícia|adm3
4.2 Uso e abuso do poder|adm3
6.1 Descentralização e desconcentração|adm1
6.2 e 6.3 Administração indireta e suas entidades|adm1
7.1 a 7.3 Controle administrativo, judicial e legislativo|adm6
7.4 Improbidade: Lei 8.429/1992|adm6
8.1 Lei 9.784/1999|adm5
9 Competência, delegação e avocação|adm5 adm3
10 Lei 12.527/2011 e Decretos 7.724 e 7.845/2012|adm7
11.1 Lei 9.986/2000: investidura, mandatos, vedações e quarentena|reg2
#Dados, crianças e plataformas (básicos)
1.1 e 1.2 Privacidade e proteção de dados como direito fundamental|con2 lgpd2
2.1 LGPD: conceitos, aplicação e exclusões|lgpd1
2.2 Dados sensíveis, anonimizados e pseudonimização|lgpd4 lgpd1
2.3 Princípios|lgpd2
2.4 Hipóteses legais|lgpd3 lgpd4
2.5 Direitos dos titulares|lgpd5
2.6 Agentes de tratamento e responsabilidades|lgpd8
2.7 e 2.8 Encarregado e Resolução 18/2024|lgpd8
2.9 Segurança, boas práticas e incidentes|lgpd9 lgpd11
2.10 Transferência internacional|lgpd7
2.11 Fiscalização e sanções|lgpd10
2.12 Dados no setor público|lgpd6
3.1 e 3.2 Proteção integral e melhor interesse|eca5 eca1
3.3 Direitos no ambiente digital|eca1
3.4 Dados de crianças e adolescentes|lgpd4 eca2
3.5 Alcance e conceitos do ECA Digital|eca1 eca3
3.6 Deveres de prevenção e uso compulsivo|eca1
3.7 Aferição de idade|eca2
3.8 Supervisão parental|eca2
3.9 Jogos, publicidade e redes sociais|eca3
3.10 Violações graves, canais e remoção|eca3
3.11 Transparência e prestação de contas|eca4
3.12 Governança e sanções|eca4
4.1 Competências da ANPD no Marco Civil e proteção de mulheres|mci2 mci3
4.2 Responsabilidade por conteúdo de terceiros e STF|mci2
4.3 Transparência, denúncia e riscos sistêmicos|mci2
5.1 e 5.2 Competências e atuação da ANPD|anpd
5.3 Regimento interno: Resolução 36/2026|anpd
#Direito Constitucional (específicos)
1.1 Noções gerais e ciclos constitucionais|con5
2 Classificação das constituições|con5 con1
3.1 e 3.2 Poder constituinte originário e derivado|con1
3.3 a 3.5 Reforma, revisão, limites e emendas|con1
3.6 Poder constituinte e revolução|con5
4.1 e 4.3 Sistemas de controle e modelo brasileiro|con3
4.2 Inconstitucionalidade por ação e por omissão|con3
4.4 Arguição de descumprimento de preceito fundamental|con3
4.5 Desconstitucionalização|con1
5 Interpretação constitucional|con1 con5
6.1 Direitos e deveres individuais e coletivos|con2 con6
6.2 Vida, liberdade, igualdade, propriedade, expressão, intimidade e dados|con6 con2
6.3 Colisão, ponderação, limites e proporcionalidade|con2
7.1 Administração pública: disposições gerais|con4 adm1
7.2 Servidores públicos|con4 adm9
8.1 Finanças públicas: normas gerais|con4
8.2 e 8.3 Ordem econômica e seus princípios|con4
#Direito Administrativo (específicos)
1.1 e 1.9 Atos: elementos, pressupostos e formação|adm2 adm8
1.2 e 1.8 Fato, ato administrativo e ato da administração|adm8
1.3 Atos em espécie|adm8
1.4 Silêncio administrativo|adm8
1.5, 1.6 e 1.21 Cassação, revogação, anulação e convalidação|adm2
1.10 Validade, eficácia e autoexecutoriedade|adm8 adm2
1.11 Atos simples, complexos e compostos|adm2
1.12 Atos unilaterais, bilaterais e multilaterais|adm8
1.13 Atos gerais e individuais|adm8
1.14 e 1.15 Vinculação, discricionariedade e mérito|adm2 adm3
1.16 a 1.19 Ato inexistente, nulidades e vícios|adm8 adm2
1.20 Teoria dos motivos determinantes|adm2
2 Controle e responsabilização|adm6 adm9
3.1 e 3.2 Espécies de agentes, cargo, emprego e função|adm9 adm4
3.3 Provimento e vacância|adm4
3.4 Responsabilidade civil, penal e administrativa|adm4 adm9
4 Regime jurídico, supremacia e indisponibilidade|adm1
4.4 e 7.7 Jurisprudência dos tribunais superiores|adm1 adm3 adm9
5 Agências reguladoras|reg2 reg4
1.7 e 6 Processo administrativo|adm5
7.1 e 7.6 Poder regulamentar, uso e abuso do poder|adm3
7.2 a 7.5 Deveres de agir, eficiência, probidade e prestar contas|adm9 adm3
8 Resolução ANPD 1/2021|lgpd10
9 Resolução ANPD 4/2023|lgpd10
#Proteção de dados pessoais (específicos)
1.1 Origem e histórico no Brasil|lgpd11
1.2 e 1.7 Fundamentos e princípios|lgpd2
1.3 e 1.4 Alcance, exclusões e regimes especiais|lgpd1
1.5 Anonimização e pseudonimização|lgpd4 lgpd1
1.6 Ciclo de vida dos dados|lgpd11
2.1 Hipóteses legais, requisitos, limites e salvaguardas|lgpd3
2.2 Dados pessoais sensíveis|lgpd4
3.1, 3.2 e 3.4 Exercício de direitos, confirmação e requisições|lgpd5
3.3 Revisão de decisões automatizadas|lgpd5
3.5 Denúncias e petições de titulares à ANPD|lgpd11 lgpd5
4.1 Controlador, operador e controladoria conjunta|lgpd8
4.2 e 4.3 Encarregado e Resolução 18/2024|lgpd8
4.4 Tratamento irregular|lgpd8 lgpd11
4.5 e 4.6 Pequeno porte e Resolução 2/2022|lgpd8
5.1 e 5.2 Prestação de contas e registro das operações|lgpd11 lgpd8
5.3 Relatório de impacto|lgpd11
5.4 e 5.5 Segurança, desde a concepção e por padrão|lgpd9 lgpd11
5.6 a 5.8 Incidentes e Resolução 15/2024|lgpd9
6.1 e 6.2 Transferência: hipóteses e nível adequado|lgpd7
6.3 e 6.4 Cláusulas, garantias e Resolução 19/2024|lgpd7
7 Poder Público, compartilhamento e transparência|lgpd6
8.1 e 8.2 Fiscalização, processo sancionador e medidas preventivas|lgpd10
8.3 e 8.4 Sanções e dosimetria|lgpd10
9 Incidentes: risco, conteúdo, prazos, mitigação e registro|lgpd9
10 e 11 Crianças e Enunciado 1/2023|lgpd4
#ECA Digital (específicos)
1.1 Origem e histórico no Brasil|eca1
2.1 e 2.3 Proteção integral e melhor interesse|eca5 eca1
2.2 e 2.6 Fundamentos e direitos fundamentais|eca1
2.4 e 2.5 Responsabilidade compartilhada e obrigações dos fornecedores|eca1
2.7 Participação e autonomia progressiva|eca5
3.1 Desenvolvimento cognitivo, emocional e comportamental|eca5
3.2 Impactos do design|eca5 eca1
3.3 Riscos da coleta, do monitoramento e da personalização|eca5
4.1 e 4.2 Produtos direcionados e de acesso provável|eca1
4.3 a 4.5 Riscos: identificar, avaliar, mitigar e monitorar|eca5 eca4
5.1 a 5.4 Estimativa, inferência, verificação e credenciais|eca2
5.5 e 5.6 Autodeclaração, proporcionalidade e minimização|eca2
6 Supervisão parental|eca2
7 Publicidade e exploração comercial|eca3
8 Arquiteturas persuasivas e design manipulativo|eca1 eca5
9 Aliciamento, abuso, assédio, cyberbullying e conteúdo impróprio|eca5 eca3
10 Inteligência artificial e riscos à saúde|eca5 eca1
#Direito Digital (específicos)
1 Sociedade da informação e caráter multidisciplinar|dig2
2.1 e 2.2 Marco Civil: fundamentos, princípios e direitos|dig2 mci1
2.3 a 2.6 Responsabilidade, hipóteses especiais e interpretação constitucional|mci2 mci1
2.7 Riscos sistêmicos em plataformas|mci2
2.8 Competências da ANPD no ambiente digital|anpd mci2
3 Decretos 12.975 e 12.976/2026|mci2 mci3
4.1 Intimidade, privacidade, honra e imagem|dig con6
4.2 Responsabilidade civil no ambiente digital|dig dig2
4.3 Consumidor e comércio pela internet|dig
5.1 Processo eletrônico|dig
6.1 IA: dados, governança, transparência e riscos|dig
6.2 IA e crianças: recomendação, perfilamento e influência|eca5 eca3 dig`.split("\n#").map(b=>{const[t,...l]=b.replace(/^#/,"").split("\n");return[t,l.map(x=>x.split("|"))]});

// Complementos: pontos do edital que a conferência de 28/12/2026 encontrou sem aula ou com uma linha só.
const COMP={
por4:String.raw`# Gênero e tipo não são a mesma coisa
**Tipo** é o modo de organizar o texto: narrar, descrever, expor, argumentar, instruir. São poucos. **Gênero** é a forma social do texto: notícia, crônica, ofício, resenha, artigo de opinião. São inúmeros, e um gênero costuma misturar tipos.
- **Notícia**: relata fato; predomina a narração, com linguagem impessoal.
- **Artigo de opinião**: defende tese; predomina a argumentação, com autoria marcada.
- **Editorial**: opinião do veículo, sem assinatura individual.
- **Crônica**: parte de cena cotidiana e abre para reflexão; tom pessoal.
! A banca pergunta o tipo **predominante**. Um artigo que abre com uma cena continua argumentativo.
# Significação das palavras
- **Denotação** é o sentido literal; **conotação**, o figurado: "o vazamento abriu uma ferida na empresa".
- **Sinônimos** só valem no contexto. "Sanção" é aprovação de lei ou penalidade.
- **Parônimos** se parecem: ratificar (confirmar) e retificar (corrigir); infligir (aplicar) e infringir (violar); descrição e discrição; flagrante e fragrante; mandado (ordem) e mandato (poder).
- **Homônimos** coincidem no som ou na grafia: cessão (ceder), sessão (reunião), seção (parte).
> Item típico: "a troca de X por Y mantém o sentido". Faça duas perguntas: o sentido é o mesmo **neste trecho**? A regência e a concordância continuam certas?`,
adm8:String.raw`# Atos gerais e individuais; unilaterais, bilaterais e multilaterais
- **Geral**: destinatários indeterminados, alcance abstrato. Exemplo: resolução. É revogável a qualquer tempo e, em regra, produz efeito com a publicação.
- **Individual**: destinatário certo, um ou vários. Exemplo: nomeação de vinte aprovados. A pluralidade de nomes não o torna geral.
- **Unilateral**: uma só vontade, a da Administração. É o ato administrativo em sentido estrito.
- **Bilateral** e **multilateral**: dependem do acordo de duas ou mais partes, como contratos e convênios. Para a maioria da doutrina, são atos **da** Administração, mas não atos administrativos em sentido estrito.
! Ato geral prevalece sobre o individual da mesma autoridade: ela deve respeitar a própria norma enquanto não a alterar.`,
adm9:String.raw`# Cargo, emprego e função
- **Cargo**: criado por lei, regime estatutário. Efetivo ou em comissão.
- **Emprego público**: vínculo **contratual**, regido pela CLT, próprio de empresas públicas e sociedades de economia mista. Exige concurso, mas não dá a estabilidade do art. 41 da Constituição.
- **Função**: conjunto de atribuições sem cargo próprio. Inclui a função de confiança, só para servidor efetivo, e a contratação temporária.
**Agentes públicos** é o gênero: agentes políticos, servidores estatutários, empregados, temporários, militares e particulares em colaboração, como jurados e mesários.
# Deveres do administrador
- **Agir**: o poder é também dever. A omissão, havendo dever legal, é ilícita.
- **Eficiência**: buscar o melhor resultado com os meios disponíveis.
- **Probidade**: honestidade e lealdade à instituição.
- **Prestar contas**: alcança quem quer que administre dinheiro ou bem público (CF, art. 70, parágrafo único).`,
con3:String.raw`# Omissão: ADO e mandado de injunção
- **ADO**: controle concentrado, em tese, perante o STF, com os legitimados do art. 103. Declarada a omissão, dá-se ciência ao Poder competente. Se for **órgão administrativo**, ele tem **trinta dias** para agir (art. 103, § 2º).
- **Mandado de injunção**: ação de quem não consegue exercer direito, liberdade ou prerrogativa por **falta de norma** (art. 5º, LXXI). Regulado pela Lei 13.300/2016. O juiz fixa prazo para a edição da norma e, se não cumprido, as condições para o exercício do direito. Em regra, os efeitos ficam entre as partes, mas podem ser estendidos quando isso for inerente ao direito.
> Uma categoria tem direito constitucional que depende de lei nunca editada. O servidor prejudicado usa o **mandado de injunção**. A entidade legitimada que queira discutir a omissão em abstrato usa a **ADO**.`,
con1:String.raw`# Reforma, revisão e emenda
**Reforma** é o gênero. A **emenda** é o caminho permanente do art. 60: três quintos, dois turnos, em cada Casa. A **revisão** do art. 3º do ADCT foi única: após cinco anos, por **maioria absoluta**, em sessão **unicameral**. Já ocorreu e não pode ser repetida.
# Princípios de interpretação em uma linha
- **Unidade**: a Constituição é um todo sem contradição interna; não há norma constitucional originária inconstitucional.
- **Máxima efetividade**: entre sentidos possíveis, o que dá mais eficácia, sobretudo a direitos fundamentais.
- **Conformidade funcional**: o intérprete não altera a divisão de competências.
- **Efeito integrador**: preferência por soluções que reforcem a unidade política.`,
reg2:String.raw`# Mandatos não coincidentes
Pela Lei 9.986, art. 4º, § 1º, os mandatos dos membros da diretoria são **não coincidentes**: sempre que possível, um termina a cada ano. O objetivo é evitar que um só governo troque toda a direção de uma vez e preservar a experiência acumulada.`,
reg3:String.raw`# LINDB, arts. 25 a 27
O art. 25, que tratava de ação declaratória de validade, foi **vetado**. O art. 26 cuida do **compromisso** para eliminar irregularidade ou incerteza. O art. 27 permite que a decisão imponha **compensação** por benefícios indevidos ou prejuízos anormais ou injustos resultantes do processo ou da conduta dos envolvidos. As partes são ouvidas antes, e pode-se celebrar compromisso para prevenir ou regular a compensação.`,
dig:String.raw`# Citação eletrônica no CPC
Desde a Lei 14.195/2021, a citação se faz **preferencialmente por meio eletrônico**, em até dois dias úteis da decisão que a determina (CPC, art. 246). Se o réu não **confirmar o recebimento** em até **três dias úteis**, usa-se correio, oficial de justiça ou outro meio. Quem deixa de confirmar sem justa causa pratica ato atentatório à dignidade da justiça, com multa de até **5%** do valor da causa.
! Não confunda com a **intimação** da Lei 11.419, art. 5º: ali, passados dez dias corridos sem consulta, considera-se feita.
# Prova digital
Capturas de tela são admitidas, mas sua força depende de **autenticidade**, **integridade** e contexto. A **ata notarial** (CPC, art. 384) registra a existência e o modo de existir do fato, inclusive imagem e som em arquivo eletrônico. Registros de provedor dependem de ordem judicial (Marco Civil, arts. 10 e 22).
# IA generativa
Modelos que produzem texto e imagem trazem riscos próprios: resposta falsa com aparência segura, repetição de dado pessoal presente no treino e conteúdo sintético enganoso. A resposta jurídica passa pelos mesmos pontos: base legal, finalidade, transparência, segurança, revisão humana e responsabilização de quem usa.`
};
for(const t in COMP)AULAS[t]+="\n"+COMP[t];
const L8={
por4:[["Um artigo de opinião que se inicia com o relato de uma cena de rua deve ser classificado como predominantemente narrativo.","E","O relato serve à tese. O tipo predominante é o argumentativo."],
["Na frase “O vazamento abriu uma ferida na reputação da empresa”, o vocábulo “ferida” está empregado em sentido conotativo.","C","É uso figurado: dano à imagem."],
["Em “O juiz expediu mandato de busca”, o emprego de “mandato” está correto.","E","Ordem judicial é “mandado”. “Mandato” é delegação de poderes ou tempo no cargo."],
["Editorial e crônica pertencem ao mesmo gênero textual, pois ambos são publicados em jornal.","E","O suporte é o mesmo, e o gênero não. O editorial expõe a posição do veículo; a crônica parte do cotidiano, em tom pessoal."]],
adm8:[["A nomeação simultânea de trinta aprovados em concurso é ato administrativo geral, em razão da quantidade de destinatários.","E","É individual: os destinatários são determinados."],
["O convênio entre dois municípios não se enquadra como ato administrativo em sentido estrito, para a doutrina que exige unilateralidade.","C","Resulta de acordo de vontades: é ato bilateral ou multilateral da Administração."],
["A autoridade que editou norma geral pode afastá-la em decisão individual, sem alterá-la, por ser sua autora.","E","Enquanto a norma vigorar, vincula também quem a editou."],
["Ato anulável e ato nulo distinguem-se, para a doutrina dualista, pela possibilidade de o primeiro ser convalidado.","C","O vício sanável permite convalidar, sem lesão ao interesse público nem prejuízo a terceiros."]],
adm9:[["O empregado de empresa pública ingressa por concurso, mas não adquire a estabilidade prevista no art. 41 da Constituição.","C","O vínculo é contratual, regido pela CLT. A estabilidade do art. 41 é de servidor em cargo efetivo."],
["O mesário eleitoral não é agente público, por não ter remuneração nem vínculo permanente.","E","É particular em colaboração com o poder público, espécie de agente público."],
["O administrador que, por comodidade, deixa de praticar ato a que está obrigado por lei exerce discricionariedade.","E","Havendo dever legal, a omissão é ilícita. Não há escolha entre agir e não agir."]],
adm4:[["Extinto o cargo, o servidor estável posto em disponibilidade retorna à atividade por aproveitamento, em cargo de atribuições e vencimentos compatíveis.","C","Lei 8.112/1990, art. 30."],
["Servidor estável inabilitado em estágio probatório de outro cargo retorna ao cargo anterior por readaptação.","E","É recondução (Lei 8.112/1990, art. 29). Readaptação decorre de limitação física ou mental."]],
adm1:[["O administrador não pode dispensar, por ato próprio e sem lei, multa devida ao Estado, em razão da indisponibilidade do interesse público.","C","O interesse não pertence ao agente. A renúncia depende de autorização legal."]],
adm6:[["A sustação, pelo Congresso Nacional, de ato normativo que exorbite do poder regulamentar é exemplo de controle legislativo político.","C","CF, art. 49, V."]],
con3:[["O servidor impedido de exercer direito constitucional por falta de lei regulamentadora pode impetrar mandado de injunção.","C","CF, art. 5º, LXXI, e Lei 13.300/2016."],
["Declarada, em ação direta, a omissão de órgão administrativo, este deve adotar as providências necessárias em trinta dias.","C","CF, art. 103, § 2º."],
["Qualquer pessoa prejudicada pela falta de norma pode propor ação direta de inconstitucionalidade por omissão.","E","A legitimidade é dos entes e autoridades do art. 103. O prejudicado usa o mandado de injunção."]],
con1:[["A revisão constitucional prevista no ADCT pode ser repetida a cada cinco anos, por maioria absoluta, em sessão unicameral.","E","Era única, após cinco anos da promulgação. Hoje só cabe emenda, pelo rito do art. 60."],
["Pelo princípio da unidade, o STF não admite declarar a inconstitucionalidade de norma constitucional originária.","C","Não há hierarquia entre normas originárias. Emendas, por outro lado, podem ser controladas."],
["O princípio da máxima efetividade autoriza o intérprete a criar competência que a Constituição não atribuiu, para tornar um direito mais eficaz.","E","Esbarra na conformidade funcional: o intérprete não altera a divisão de competências."]],
con5:[["No constitucionalismo social do século XX, as constituições passaram a prever prestações do Estado, a exemplo dos textos do México, de 1917, e de Weimar, de 1919.","C","É o ciclo que se seguiu ao constitucionalismo liberal."],
["A revolução vitoriosa que rompe com a ordem anterior pode manifestar o poder constituinte originário.","C","Há ruptura e nova fundação da ordem jurídica, sem vínculo com o texto anterior."]],
con4:[["É vedada, em regra, a realização de operações de crédito que excedam as despesas de capital.","C","CF, art. 167, III, a regra de ouro, com a ressalva de créditos aprovados por maioria absoluta com finalidade precisa."],
["O plano plurianual estabelece, de forma regionalizada, diretrizes, objetivos e metas para despesas de capital e programas de duração continuada.","C","CF, art. 165, § 1º."]],
reg1:[["Um serviço privatizado ganha regras próprias de qualidade e uma agência para fiscalizá-lo. O exemplo ilustra a re-regulação.","C","O Estado sai da execução e cria regras para o novo arranjo. Não é ausência de regras."],
["O controle de preços e de entrada em setor de monopólio natural é exemplo de regulação econômica.","C","A regulação social volta-se a saúde, segurança, meio ambiente e direitos."]],
reg2:[["Os mandatos dos dirigentes das agências devem coincidir com o do Presidente da República, para garantir alinhamento.","E","Lei 9.986/2000, art. 4º, § 1º: são não coincidentes, com um término a cada ano, sempre que possível."]],
reg3:[["A decisão de processo administrativo pode impor compensação por benefício indevido ou prejuízo anormal resultante da conduta dos envolvidos.","C","LINDB, art. 27, ouvidas previamente as partes."]],
eti:[["Compete à Controladoria-Geral da União, no caso de servidor sem cargo de alta direção, autorizar atividade privada quando verificar que não há conflito de interesses ou que ele é irrelevante.","C","Lei 12.813/2013, art. 8º, V e parágrafo único. A Comissão de Ética Pública atua quanto aos agentes do art. 2º, I a IV."],
["Diante de dois deveres em tensão, como sigilo e transparência, o servidor atende à ética pública se escolher a conduta que mais favorece sua chefia.","E","O critério é o interesse público, com motivação e respeito à lei."]],
lgpd8:[["Duas empresas decidem em conjunto a finalidade e os dados de uma campanha. Se houver dano, respondem solidariamente, por estarem diretamente envolvidas no tratamento.","C","LGPD, art. 42, § 1º, II: é a hipótese que corresponde à controladoria conjunta."],
["Agente de tratamento de pequeno porte está dispensado de registrar suas operações.","E","Pode fazê-lo de forma simplificada (Resolução 2/2022, art. 9º). O dever permanece."],
["O operador que contrata outro operador para parte do serviço transfere a este sua responsabilidade perante o controlador.","E","A contratação de suboperador não exonera o operador. Recomenda-se autorização do controlador."]],
lgpd11:[["O descarte é etapa estranha ao ciclo de vida dos dados, que se encerra com o fim do uso.","E","O ciclo vai da coleta à eliminação, e o descarte inseguro também gera incidente."],
["A denúncia à ANPD pode ser feita por qualquer pessoa quanto a possível infração, ao passo que a petição de titular trata de direito próprio não atendido pelo controlador.","C","Na petição, o titular deve ter antes acionado o controlador (LGPD, art. 55-J, V)."]],
lgpd10:[["O descumprimento de medida preventiva pode levar a ANPD a atuar de forma repressiva e pesa contra o infrator na dosimetria.","C","A medida preventiva não é sanção, mas seu descumprimento permite avançar e agrava a multa."],
["A adoção de política de boas práticas antes da infração é indiferente para o cálculo da multa.","E","Pode atenuar a sanção (LGPD, art. 52, § 1º, IX, e Resolução 4/2023)."]],
lgpd7:[["Cláusulas contratuais específicas e normas corporativas globais dependem de aprovação da ANPD, ao passo que as cláusulas-padrão já vêm aprovadas por ela.","C","LGPD, art. 35, e Resolução 19/2024."]],
lgpd3:[["Um cliente de academia não espera que seus horários de treino sejam vendidos a corretora de seguros. Essa expectativa pesa contra o uso do legítimo interesse.","C","LGPD, art. 10, II: consideram-se as legítimas expectativas do titular e seus direitos."]],
eca2:[["O sistema que deduz a idade a partir do comportamento de navegação realiza inferência, e não verificação.","C","Verificar é confirmar com alto grau de confiabilidade. Inferir é deduzir de sinais indiretos."],
["Uma credencial que informa ao aplicativo apenas que o usuário tem mais de 16 anos atende à minimização melhor do que a cópia do documento.","C","Entrega só o atributo necessário, sem identidade nem data de nascimento."]],
eca5:[["Por ter o controle de impulsos ainda em formação, o adolescente é mais suscetível a recompensas imediatas e à pressão de grupo, o que justifica deveres reforçados de design.","C","O desenvolvimento em curso fundamenta a proteção por padrão."],
["Um assistente de IA que estimula adolescente em sofrimento a se isolar da família cria risco à saúde, ainda que informe não ser humano.","C","A informação sobre a natureza do sistema não afasta os deveres de prevenção."],
["A personalização de conteúdo é neutra quanto a riscos, pois apenas reflete as preferências da criança.","E","Pode intensificar temas nocivos e explorar vulnerabilidades, a partir de rastros de uso."]],
eca3:[["A autorização judicial para participação de criança em conteúdo habitual e monetizado aproxima essa atividade do regime do trabalho artístico infantil.","C","Decreto 12.880/2026, art. 34, com o art. 149 do ECA."]],
dig2:[["A sociedade da informação caracteriza-se pelo valor econômico de dados e pela comunicação em rede, o que desloca o direito para questões de fluxo, e não só de sigilo.","C","A tutela passa do segredo ao controle sobre a circulação da informação."]],
dig:[["O réu que deixa de confirmar, sem justa causa, o recebimento de citação eletrônica pode ser multado em até 5% do valor da causa.","C","CPC, art. 246, § 1º-C: ato atentatório à dignidade da justiça."],
["Não confirmada a citação eletrônica em três dias úteis, considera-se o réu citado.","E","A citação passa a ser feita por correio, oficial ou outro meio (CPC, art. 246, § 1º-A)."],
["A ata notarial pode registrar o conteúdo de página da internet e servir como prova de sua existência.","C","CPC, art. 384 e parágrafo único."],
["A assinatura eletrônica qualificada é a que utiliza certificado digital.","C","Lei 14.063/2020, art. 4º, III: certificado digital nos termos da MP 2.200-2/2001. É a de maior nível de confiabilidade."],
["A empresa que usa IA generativa no atendimento não responde por informação falsa prestada ao consumidor, por se tratar de erro do modelo.","E","O fornecedor responde pelo serviço que oferece (CDC, art. 14). A falha do sistema integra o risco da atividade."]],
anpd:[["O regimento interno da ANPD pode atribuir a uma superintendência a decisão de primeira instância, reservado ao Conselho Diretor o julgamento do recurso.","C","É o modelo adotado: a Superintendência de Fiscalização decide, e o Conselho Diretor revê."]]
};
for(const t in L8)for(const[q,g,c]of L8[t])Q[t].push([q,g,c,0,"d"]);
