// Aulas completas de Proteção de Dados e ANPD. Mesma marcação de aulas.js.
Object.assign(AULAS,{
lgpd1:String.raw`# O objeto da lei
A LGPD protege a **pessoa natural**. Seu objetivo é resguardar a liberdade, a privacidade e o **livre desenvolvimento da personalidade** (art. 1º). A proteção não depende de o dado ser íntimo: nome e CPF também são dados pessoais.
A lei vale para o tratamento em **qualquer meio**, inclusive em papel, feito por pessoa natural ou jurídica, pública ou privada. Suas normas gerais são de interesse **nacional** e obrigam União, estados, Distrito Federal e municípios.
# Âmbito territorial (art. 3º)
Basta **um** destes critérios:
- o tratamento ocorre no território nacional;
- a atividade visa **oferecer bens ou serviços** a pessoas localizadas no Brasil, ou tratar dados dessas pessoas;
- os dados foram **coletados** no Brasil. Considera-se coletado aqui o dado de quem **se encontrava** no país no momento da coleta.
Não importam a sede da empresa, o país onde estão os servidores nem a **nacionalidade** do titular.
> Uma turista japonesa, em férias em Recife, preenche cadastro em aplicativo de empresa canadense com servidores na Irlanda. A LGPD se aplica: ela estava no Brasil quando os dados foram coletados.
# Quando a lei não se aplica (art. 4º)
- Pessoa natural, para fins **exclusivamente particulares e não econômicos**.
- Fins exclusivamente **jornalísticos e artísticos**.
- Fins exclusivamente **acadêmicos**, mas continuam valendo os arts. **7º e 11**.
- Fins exclusivos de **segurança pública, defesa nacional, segurança do Estado** ou investigação e repressão de **infrações penais**.
- Dados vindos do exterior, sem comunicação com agentes brasileiros nem transferência a terceiro país, se o país de origem tiver proteção **adequada**.
Nas matérias de segurança e investigação, exige-se **lei específica**, com medidas proporcionais, devido processo, princípios gerais e direitos do titular. Empresa privada só trata esses dados sob **tutela** de pessoa jurídica de direito público. Nunca a **totalidade** do banco, salvo se seu capital for integralmente público. A ANPD emite opiniões técnicas e **deve solicitar relatório de impacto**.
! A exclusão não cria terreno sem regras. O STF aplicou a proteção constitucional de dados mesmo antes da vigência da LGPD.
~ O condomínio que filma a entrada age para fim particular? A lei fala em **pessoa natural**. Condomínio e empresa não se beneficiam da primeira exceção.
# Dado pessoal, sensível, anonimizado
- **Dado pessoal**: informação de pessoa identificada ou **identificável**. A placa do carro e o endereço IP podem identificar.
- **Dado sensível**: origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização religiosa, filosófica ou política, saúde, vida sexual, **genética** e **biometria**. O STJ trata o rol como **taxativo**. Dado financeiro não está nele.
- Se um tratamento **revela** dado sensível e pode causar dano, aplica-se o regime do art. 11 (§ 1º). Compras de farmácia podem revelar saúde.
- **Dado anonimizado**: não identifica, com meios técnicos **razoáveis e disponíveis na ocasião**. Fica fora da lei.
- Volta a ser dado pessoal se o processo **for revertido** com meios próprios ou **puder ser** revertido com esforços razoáveis. Pesam custo, tempo e tecnologia.
- **Dado pseudonimizado**: só se associa à pessoa com informação guardada **separadamente**. **Continua sendo dado pessoal.** Trocar o nome por um código não é anonimizar.
- **Perfil comportamental** de pessoa identificada pode ser considerado dado pessoal (art. 12, § 2º).
# Quem é quem
- **Titular**: a pessoa natural a quem os dados se referem.
- **Controlador**: toma as **decisões**. **Operador**: trata **em nome** do controlador.
- **Agentes de tratamento**: só esses dois. **Encarregado** é canal de comunicação e **não** é agente.
- **Tratamento**: toda operação, da coleta à **eliminação**. Apenas armazenar já é tratar.
- **Bloqueio** suspende temporariamente e mantém a guarda. **Eliminação** exclui.
- **Uso compartilhado**: comunicação ou interconexão de dados entre órgãos públicos, ou entre eles e entes privados.
- **Órgão de pesquisa**: público, ou privado **sem fins lucrativos**, com missão de pesquisa. Startup comercial não se enquadra.
# Questões comentadas
? E|A LGPD não se aplica a dados de estrangeiro em viagem pelo Brasil, por falta de vínculo de nacionalidade.|O critério é estar no território no momento da coleta.
? C|O armazenamento de dados pessoais, ainda que sem consulta posterior, constitui tratamento.|Art. 5º, X: o rol inclui arquivamento e armazenamento.
? E|O tratamento para fins exclusivamente acadêmicos é integralmente excluído da LGPD.|Aplicam-se os arts. 7º e 11, ou seja, é preciso ter base legal.
? C|A substituição do nome por código, com a chave guardada pelo controlador em ambiente separado, não retira a natureza pessoal do dado.|É pseudonimização (art. 13, § 4º).
? E|Uma empresa privada pode tratar a totalidade de banco de dados de segurança pública, desde que contratada por licitação.|Só se tiver capital integralmente público (art. 4º, § 4º).`,
lgpd2:String.raw`# Fundamentos e princípios não são a mesma coisa
**Fundamentos** (art. 2º) dizem **por que** a disciplina existe. **Princípios** (art. 6º) dizem **como** tratar. A banca troca as listas.
Os sete fundamentos:
- respeito à **privacidade**;
- **autodeterminação informativa**;
- liberdade de expressão, informação, comunicação e opinião;
- inviolabilidade da intimidade, honra e imagem;
- desenvolvimento **econômico e tecnológico** e inovação;
- **livre iniciativa**, livre concorrência e defesa do consumidor;
- direitos humanos, livre desenvolvimento da personalidade, dignidade e cidadania.
Repare no equilíbrio. A lei nasce de valores da pessoa **e** da economia. Item que trate a LGPD como lei contra a inovação contraria o art. 2º.
**Autodeterminação informativa** é o poder da pessoa de saber e influir no destino de seus dados. O conceito ganhou força com a decisão do Tribunal Constitucional alemão sobre o **censo de 1983**. A ideia central: na era do processamento eletrônico, **não existe dado insignificante**, porque o cruzamento muda o seu valor.
# Boa-fé e os dez princípios
A **boa-fé** está no caput do art. 6º, ao lado dos princípios.
- **Finalidade**: propósitos legítimos, específicos, explícitos e **informados**. Proíbe uso posterior **incompatível**.
- **Adequação**: o tratamento combina com a finalidade **informada**, conforme o contexto.
- **Necessidade**: o **mínimo** de dados, pertinentes, proporcionais e não excessivos.
- **Livre acesso**: consulta facilitada e gratuita sobre forma, duração e **integralidade** dos dados.
- **Qualidade**: exatidão, clareza, relevância, atualização.
- **Transparência**: informações claras sobre o tratamento **e os agentes**, observados os segredos comercial e industrial.
- **Segurança**: medidas técnicas e administrativas contra acesso indevido, perda, alteração.
- **Prevenção**: evitar que o **dano** ocorra.
- **Não discriminação**: veda fins discriminatórios **ilícitos ou abusivos**.
- **Responsabilização e prestação de contas**: **demonstrar** medidas eficazes, inclusive sua **eficácia**.
# Os pares que a banca confunde
**Finalidade e adequação.** Finalidade é o propósito em si. Adequação compara o que se faz com o que se informou.
**Adequação e necessidade.** Adequação pergunta “combina?”. Necessidade pergunta “precisa de tudo isso?”.
**Segurança e prevenção.** Segurança protege os dados. Prevenção evita danos do **tratamento**, mesmo sem invasão. Um algoritmo que expõe adolescentes a risco pode ser seguro e falhar na prevenção.
**Livre acesso e transparência.** Livre acesso é o titular consultar o que é **dele**. Transparência é informar, de forma geral, o que se faz.
> Um aplicativo de lanterna pede acesso à lista de contatos. Falha a **necessidade**: o serviço funciona sem isso. Se ele informou que usaria os contatos “para melhorar a experiência” e os vende a anunciantes, falham também **finalidade** e **transparência**.
> Uma escola coleta endereço para entrega de boletins e depois o usa para enviar propaganda eleitoral do diretor. O uso posterior é **incompatível**. Não importa que a coleta tenha sido lícita.
# Uso secundário
A lei não proíbe todo novo uso. Proíbe o **incompatível**. Avalie a relação entre as finalidades, o contexto, a natureza dos dados e a expectativa do titular. Para dados de acesso público ou tornados públicos pelo titular, o art. 7º, § 7º, admite novas finalidades, com propósitos legítimos e específicos e respeito aos direitos.
# Não discriminação e algoritmos
Diferenciar não é discriminar ilicitamente. Cobrar seguro conforme risco técnico pode ser lícito. O que se veda é o fim **ilícito ou abusivo**. A discriminação pode ser **indireta**: o CEP como substituto de raça ou renda.
! O princípio da responsabilização é a tradução de **accountability**. Não basta cumprir. É preciso **provar** que se cumpre e que a medida funciona.
~ Parte da doutrina vê na responsabilização um sinal de responsabilidade **objetiva** ou “proativa”. Outra parte aponta que os arts. 42 a 44 exigem violação da lei e, por isso, adotam modelo **subjetivo** com culpa presumida. A LGPD não rotula. Item que afirme rótulo “expresso na lei” está errado.
# Questões comentadas
? E|A autodeterminação informativa é um dos princípios enumerados no art. 6º da LGPD.|É fundamento (art. 2º, II).
? C|O desenvolvimento econômico e tecnológico figura entre os fundamentos da disciplina da proteção de dados.|Art. 2º, V.
? E|O princípio da adequação impõe a limitação do tratamento ao mínimo necessário.|É a necessidade. Adequação é compatibilidade com a finalidade informada.
? C|A demonstração da eficácia das medidas adotadas integra o princípio da responsabilização e prestação de contas.|Art. 6º, X.
? E|A LGPD veda qualquer tratamento de dados que resulte em diferenciação entre titulares.|Veda os fins discriminatórios ilícitos ou abusivos.`,
lgpd3:String.raw`# Sem base legal, não há tratamento
Todo tratamento precisa de ao menos **uma** hipótese do art. 7º (dados comuns) ou do art. 11 (sensíveis). O consentimento **não é superior** às outras. São dez portas, no mesmo plano.
A base se escolhe **antes** e para **cada finalidade**. Trocar de base depois que a primeira caiu fere a boa-fé e a transparência.
# As dez hipóteses do art. 7º
- **Consentimento** do titular.
- **Obrigação legal ou regulatória** do **controlador**.
- **Políticas públicas**, pela administração pública, previstas em lei, regulamento, contrato, convênio ou instrumento semelhante.
- **Estudos por órgão de pesquisa**, com anonimização sempre que possível.
- **Contrato** ou procedimentos preliminares, de que o titular seja parte e **a pedido dele**.
- **Exercício regular de direitos** em processo judicial, administrativo ou arbitral.
- **Proteção da vida** ou da incolumidade física, do titular **ou de terceiro**.
- **Tutela da saúde**, **exclusivamente** por profissionais de saúde, serviços de saúde ou autoridade sanitária.
- **Legítimo interesse** do controlador ou de **terceiro**.
- **Proteção do crédito**.
> Uma empresa guarda dados de folha de pagamento por anos. Base: obrigação legal. Pedir consentimento ao empregado seria inútil e enganoso, porque ele não poderia recusar.
# Consentimento
É manifestação **livre, informada e inequívoca**, para finalidade **determinada**.
- Por escrito, em **cláusula destacada**, ou por outro meio que **demonstre** a vontade.
- O **ônus da prova** é do controlador.
- Autorização **genérica** é **nula**. Também é nulo se a informação foi enganosa, abusiva ou não foi dada antes, com clareza.
- **Revogável** a qualquer momento, de forma gratuita e facilitada. O que foi feito antes fica **ratificado**, enquanto não houver pedido de eliminação.
- Para **compartilhar** com outro controlador, exige-se consentimento **específico**, salvo se houver dispensa legal.
- Mudou a finalidade para outra incompatível? O controlador informa **antes**, e o titular pode revogar.
**Livre** pressupõe escolha real. Onde há grande desequilíbrio, como entre empregador e empregado ou cidadão e Estado, o consentimento é frágil. Se o tratamento é **condição** para obter o serviço, o titular deve ser informado com **destaque** (art. 9º, § 3º).
! Silêncio, caixa já marcada e “ao continuar navegando” não mostram vontade inequívoca.
# Legítimo interesse
É a base mais flexível e a que mais exige cuidado. O art. 10 pede **finalidade legítima**, a partir de **situação concreta**, como apoio e promoção de atividades do controlador ou proteção do titular e prestação de serviços que o beneficiem.
Teste usual, em etapas:
- **Finalidade**: o interesse é legítimo, concreto e atual?
- **Necessidade**: só os dados **estritamente necessários**?
- **Balanceamento**: respeita a **legítima expectativa** e não prevalecem direitos do titular?
- **Salvaguardas**: transparência reforçada, meios de oposição.
A ANPD **pode solicitar** relatório de impacto. O registro das operações ganha importância **especial** (art. 37). **Não serve para dado sensível.** Para crianças e adolescentes, só com prevalência do melhor interesse, avaliada no caso concreto.
> Uma loja envia a clientes ofertas de produtos parecidos com os que compraram, com botão de saída. Pode caber legítimo interesse. Vender a lista a terceiros está fora da expectativa: não cabe.
# Dados públicos
- **Acesso público**: respeite a **finalidade, a boa-fé e o interesse público** que justificaram a divulgação (§ 3º).
- **Tornados manifestamente públicos pelo titular**: dispensa-se o **consentimento**, mas não os princípios nem os direitos (§ 4º).
Dado público não é dado sem dono.
# Contrato e crédito
A base **contratual** cobre o que é **necessário** ao contrato pedido pelo titular. Entregar a compra exige endereço. Não exige estado civil.
A **proteção do crédito** convive com o CDC e com a Lei do Cadastro Positivo. A pontuação de crédito dispensa consentimento, mas o consumidor pode pedir esclarecimentos (Súmula 550 do STJ).
# Questões comentadas
? E|O consentimento é a hipótese preferencial de tratamento, e as demais só se aplicam se ele for recusado.|Não há hierarquia entre as bases.
? E|A revogação do consentimento torna ilícitos os tratamentos realizados antes dela.|Eles ficam ratificados, enquanto não houver pedido de eliminação (art. 8º, § 5º).
? C|Cabe ao controlador provar que o consentimento foi obtido conforme a lei.|Art. 8º, § 2º.
? E|A tutela da saúde pode fundamentar o tratamento feito por empresa de tecnologia que recomenda exercícios.|É exclusiva de profissionais e serviços de saúde e de autoridade sanitária.
? C|O legítimo interesse pode ser de terceiro, e não apenas do controlador.|Art. 7º, IX.`,
lgpd4:String.raw`# Por que certos dados têm regime próprio
O dado sensível expõe a pessoa a **discriminação** ou a dano mais grave. Por isso, o art. 11 estreita as portas.
Bases do art. 11:
- **consentimento específico e destacado**, para finalidades específicas;
- sem consentimento, quando **indispensável** para: obrigação legal ou regulatória; **uso compartilhado** para políticas públicas previstas em **leis ou regulamentos**; estudos por órgão de pesquisa; exercício regular de direitos, **inclusive em contrato**; proteção da vida; tutela da saúde; e **prevenção à fraude e segurança do titular** em identificação e autenticação de cadastro eletrônico.
Compare com o art. 7º. **Não aparecem** no art. 11: legítimo interesse, proteção do crédito e execução de contrato como base autônoma. Repare ainda: política pública com dado sensível exige lei ou regulamento; **contrato e convênio não bastam**.
! A biometria para liberar o celular pode usar a base de prevenção à fraude, mas só se não prevalecerem direitos do titular. A base não autoriza reaproveitar a biometria para publicidade.
# Dados de saúde
- É **vedado** o compartilhamento entre controladores para obter **vantagem econômica**, salvo em prestação de serviços de saúde, assistência farmacêutica e assistência à saúde, **em benefício do titular**; para portabilidade; ou para transações financeiras e administrativas do próprio serviço.
- Plano de saúde **não pode** usar dado de saúde para **selecionar risco** na contratação nem para excluir beneficiário.
- Quanto aos **demais** dados sensíveis, o uso com vantagem econômica **pode** ser vedado ou regulado pela ANPD (§ 3º).
**Pesquisa em saúde pública** (art. 13): os dados ficam **dentro** do órgão, em ambiente controlado, sem transferência a terceiro e sem revelar dados pessoais nos resultados.
> Uma farmácia oferece desconto em troca do CPF e repassa o histórico de compras a uma operadora de plano. O histórico revela saúde. Há compartilhamento com fim econômico, vedado, e possível seleção de risco.
# Crianças e adolescentes (art. 14)
A regra mestra é o **melhor interesse**. **Criança** tem até 12 anos incompletos; **adolescente**, de 12 a 18.
- **Criança**: consentimento **específico e em destaque** de **ao menos um** dos pais ou do responsável.
- O dever de consentimento parental do § 1º refere-se a **criança**. O texto não repete a exigência para adolescente.
- **Exceções** ao consentimento: contatar os pais, **uma única vez** e **sem armazenar**, ou **proteger** a criança. Em nenhum caso repassar a terceiro.
- Não condicionar participação em **jogos** ou aplicações a dados além dos **estritamente necessários**.
- Fazer **esforços razoáveis** para verificar que foi mesmo o responsável quem consentiu.
- Informar de modo **simples**, com recursos audiovisuais quando adequado.
**Enunciado CD/ANPD nº 1/2023**: o tratamento de dados de crianças e adolescentes pode usar as hipóteses do **art. 7º ou do art. 11**, desde que **observado e prevalecente** o melhor interesse, avaliado no **caso concreto**. O consentimento dos pais, portanto, não é a única porta.
~ Antes do Enunciado, havia três leituras: só consentimento parental; aplicação dos arts. 7º e 11; ou regime de dado sensível por equiparação. A ANPD escolheu a segunda, com a condição do melhor interesse.
O **ECA Digital** soma deveres: proíbe perfilamento para publicidade dirigida a esse público e exige proteção por padrão.
# Término e eliminação
O tratamento termina quando:
- a **finalidade** foi alcançada ou os dados deixaram de ser necessários;
- acabou o **período**;
- o **titular** comunica, inclusive ao revogar o consentimento, resguardado o interesse público;
- a **ANPD** determina, por violação.
Depois do término, elimina-se. Conserva-se só para:
- **obrigação legal** ou regulatória do controlador;
- **estudo** por órgão de pesquisa, com anonimização se possível;
- **transferência a terceiro**, com respeito à lei;
- **uso exclusivo do controlador**, vedado o acesso de terceiro, com dados **anonimizados**.
! “Podemos precisar um dia” não é hipótese de conservação.
> Um cliente encerra a conta e pede a eliminação de tudo. O banco apaga dados de marketing e mantém os registros que a regulação obriga a guardar. Está correto, se explicar o motivo.
# Questões comentadas
? E|O legítimo interesse pode fundamentar o tratamento de dado biométrico, se houver balanceamento documentado.|Não consta do art. 11.
? E|A execução de política pública respaldada apenas em convênio autoriza o tratamento de dados sensíveis pela administração.|Para sensíveis, o art. 11 exige política prevista em leis ou regulamentos.
? C|Segundo a ANPD, dados de crianças podem ser tratados com base em obrigação legal, se prevalecer o melhor interesse no caso concreto.|Enunciado 1/2023.
? C|É vedado à operadora de plano de saúde tratar dados de saúde para seleção de riscos na contratação.|Art. 11, § 5º.
? E|Encerrado o tratamento, o controlador pode conservar dados identificados para uso próprio em estudos de mercado.|O uso exclusivo do controlador exige anonimização.`,
lgpd5:String.raw`# A pessoa no centro
Os dados pertencem ao **titular** (art. 17). O controlador os trata, mas não vira dono. Os direitos se exercem **a qualquer momento**, mediante **requisição**, **sem custo**.
# Os direitos do art. 18
- **Confirmação** da existência de tratamento.
- **Acesso** aos dados.
- **Correção** de dados incompletos, inexatos ou desatualizados.
- **Anonimização, bloqueio ou eliminação** de dados **desnecessários, excessivos** ou tratados em **desconformidade**.
- **Portabilidade** a outro fornecedor, com requisição expressa, conforme regulamento da ANPD.
- **Eliminação** dos dados tratados com **consentimento**, salvo as hipóteses do art. 16.
- **Informação** sobre entidades com quem houve uso compartilhado.
- **Informação** sobre a possibilidade de **não consentir** e as consequências.
- **Revogação** do consentimento.
Há duas eliminações, e a banca as mistura. A do inciso IV atinge dado **irregular ou excessivo**, qualquer que seja a base. A do inciso VI atinge dado tratado com **consentimento**, mesmo que regular.
**Oposição** (§ 2º): o titular pode se opor a tratamento feito com **outra base** que não o consentimento, **em caso de descumprimento** da lei. Não é um veto livre.
**Portabilidade** não inclui dado já **anonimizado** (§ 7º).
# Como pedir e em que prazo
O pedido parte do titular ou de **representante** legalmente constituído, dirigido ao agente de tratamento.
Para **confirmação e acesso** (art. 19):
- **imediatamente**, em formato **simplificado**;
- em até **15 dias**, por **declaração clara e completa**, com origem dos dados, critérios e finalidade.
O titular escolhe meio **eletrônico** ou **impresso**. Se a base for **consentimento ou contrato**, pode pedir **cópia eletrônica integral**.
Se não puder atender de imediato, o controlador responde que **não é agente** daqueles dados, indicando quem é, se possível, ou explica as **razões** de fato ou de direito.
Corrigiu, eliminou, anonimizou ou bloqueou? Deve avisar **de imediato** aos agentes com quem compartilhou, salvo se impossível ou se exigir **esforço desproporcional**.
! Agente de **pequeno porte** tem prazos em **dobro** para atender titulares, conforme a Resolução CD/ANPD nº 2/2022, com exceções. Pode também dar declaração simplificada em até 15 dias.
Perante o **Poder Público**, prazos e procedimentos seguem legislação específica: Lei do Habeas Data, Lei 9.784 e LAI (art. 23, § 3º).
# Decisões automatizadas (art. 20)
O titular pode pedir **revisão** de decisão tomada **unicamente** com base em tratamento automatizado que afete seus **interesses**. Isso inclui perfil pessoal, profissional, de **consumo**, de **crédito** e aspectos da personalidade.
- O controlador fornece, quando solicitado, informações sobre **critérios e procedimentos**, observados os segredos comercial e industrial.
- Se **negar** a informação alegando segredo, a ANPD **pode auditar** para verificar **aspectos discriminatórios**.
- A lei **não exige** revisão por **pessoa natural**. O trecho que previa isso foi vetado.
~ Há quem sustente que revisão feita pela mesma máquina seria vazia e que a boa-fé pede participação humana. É argumento doutrinário. O texto legal garante **revisão**, sem dizer quem a faz.
> Um banco digital recusa empréstimo em segundos, por sistema. A cliente pede revisão e os critérios. O banco responde “segredo comercial” e encerra. O pedido de informação pode encontrar limite no segredo, mas a recusa total abre caminho à auditoria. E a revisão continua devida.
# Proteções adicionais
- Dados usados no **exercício regular de direitos** não podem ser usados **contra** o titular (art. 21). Consultar um advogado ou processar a empresa não pode virar “alerta” no cadastro.
- A defesa em juízo pode ser **individual ou coletiva** (art. 22).
# Reclamar à ANPD
**Petição de titular**: trata de dados **próprios** contra um controlador. A ANPD a aprecia depois de **comprovado** que houve reclamação ao controlador **não solucionada** no prazo (art. 55-J, V). O titular também pode ir aos **órgãos de defesa do consumidor** (art. 18, § 8º).
**Denúncia**: comunicação de possível infração, feita por qualquer pessoa. Não exige ser o titular.
As duas são espécies de **requerimento**. A ANPD pode analisá-las de forma **agregada** e padronizar providências. Reclamar à ANPD não impede ir ao Judiciário.
# Questões comentadas
? E|O titular pode exigir que a revisão de decisão automatizada seja feita por pessoa natural, por previsão expressa da LGPD.|A lei garante a revisão, sem impor revisor humano.
? E|A portabilidade abrange os dados anonimizados pelo controlador.|Art. 18, § 7º, exclui.
? C|Em formato simplificado, a confirmação da existência de tratamento deve ser providenciada imediatamente.|Art. 19, I.
? E|A petição do titular pode ser apresentada à ANPD sem contato prévio com o controlador.|Precisa comprovar reclamação não solucionada.
? C|O direito de oposição alcança tratamento feito com dispensa de consentimento, em caso de descumprimento da lei.|Art. 18, § 2º.`,
lgpd6:String.raw`# O Estado também é controlador
O Poder Público trata dados de todos, muitas vezes sem que a pessoa possa recusar. O Capítulo IV da LGPD fixa a condição: tratar para atender **finalidade pública**, na persecução do **interesse público**, com o objetivo de executar **competências legais** ou cumprir atribuições do serviço público (art. 23).
Deveres:
- **informar** as hipóteses em que trata dados, com previsão legal, finalidade, procedimentos e práticas, em veículo de fácil acesso, de preferência no **site**;
- indicar **encarregado**;
- manter dados em formato **interoperável e estruturado** (art. 25).
Quais bases o Estado usa? Em geral, **política pública** e **obrigação legal**. O consentimento é exceção: o cidadão raramente está em posição de recusar.
! A LGPD não afasta a LAI. As duas convivem. A LGPD não é desculpa para esconder informação de interesse público, e a LAI não autoriza expor intimidade.
# Quem segue qual regime
- **Órgãos, autarquias e fundações públicas**: regime do Capítulo IV.
- **Cartórios**: mesmo tratamento das pessoas jurídicas de **direito público**. Devem dar acesso eletrônico aos dados para a administração.
- **Estatais em concorrência** (art. 173 da Constituição): regime das empresas **privadas**.
- **Estatais executando política pública**: regime do **Poder Público**, **no âmbito** dessa execução.
> Um banco público oferece cartão de crédito em disputa com bancos privados e, ao mesmo tempo, paga um benefício social. No cartão, regime privado. No benefício, regime público. A mesma empresa, dois regimes.
# Compartilhamento entre órgãos (art. 26)
Precisa atender a **finalidades específicas** de execução de políticas públicas e atribuição legal, com respeito aos princípios. Pertencer à mesma União **não** libera o fluxo.
Na **ADI 6.649 e na ADPF 695**, o STF exigiu propósitos legítimos, específicos e explícitos, compatibilidade, limitação ao mínimo necessário e publicidade. O tratamento irregular gera **responsabilidade civil** do Estado. A violação **dolosa** do dever de publicidade pode configurar **improbidade**.
# Repasse a entidade privada
A regra é a **vedação** (art. 26, § 1º). Exceções:
- **execução descentralizada** de atividade pública que exija a transferência, só para esse fim;
- dados **acessíveis publicamente**;
- **previsão legal** ou respaldo em contratos, convênios ou instrumentos semelhantes;
- prevenção de **fraudes** ou proteção da segurança e integridade do titular, vedado outro uso.
Contratos e convênios devem ser **comunicados à ANPD** (§ 2º).
A comunicação de dados de pessoa jurídica de direito público a pessoa de direito **privado** é informada à ANPD e depende de **consentimento**, **salvo** dispensa legal, uso compartilhado com publicidade ou as exceções acima (art. 27).
~ As exceções são tão largas que parte da doutrina critica o art. 27: a regra do consentimento quase desaparece. O item costuma cobrar a **literalidade**.
# O que a ANPD pode fazer com órgão público
- pedir **informações** e emitir **parecer técnico** (art. 29);
- enviar **informe com medidas** para cessar a violação (art. 31);
- solicitar a publicação de **relatório de impacto** e sugerir padrões (art. 32);
- aplicar **sanções**, exceto **multa simples e multa diária** (art. 52, § 3º).
Os agentes podem responder também pela Lei 8.112, pela Lei de Improbidade e pela LAI. A ANPD comunica o descumprimento por órgãos federais ao **controle interno**.
# Transparência com proteção
O art. 31 da LAI restringe por até **cem anos** o acesso a informação de intimidade e vida privada. Em regra, a divulgação nominal da **remuneração** de servidor é legítima: há interesse público, e a **EC 143/2026** hoje a exige para todo valor pago. Já o **endereço** do servidor não precisa ser exposto.
O teste é o mesmo de sempre: qual é a finalidade da divulgação e qual é o mínimo de dados que a atende?
> Um município publica lista de beneficiários com nome, CPF completo, endereço e doença. A transparência do gasto se cumpre com menos: valores, critérios e identificação parcial. Dado de saúde não deveria aparecer.
# Questões comentadas
? E|Empresa pública que atua em concorrência submete-se integralmente ao regime dos órgãos públicos na LGPD.|Segue o regime privado, salvo ao operacionalizar política pública.
? C|Os serviços notariais e de registro têm, na LGPD, o mesmo tratamento das pessoas jurídicas de direito público.|Art. 23, § 4º.
? E|Órgão público que viole a LGPD está imune a sanções da ANPD.|Só não cabem multas. Advertência, publicização, bloqueio, eliminação, suspensão e proibição são possíveis.
? C|Contratos que respaldam a transferência de dados do Poder Público a entidade privada devem ser comunicados à ANPD.|Art. 26, § 2º.
? E|O compartilhamento de dados entre ministérios dispensa finalidade específica, por integrarem a mesma pessoa jurídica.|O STF afastou essa ideia na ADI 6.649.`,
lgpd7:String.raw`# O problema
Dados circulam pelo mundo em segundos. Se saírem para um país sem proteção, os direitos do titular ficam no papel. A LGPD não proíbe a saída, mas exige um **mecanismo válido**, além da **base legal**.
São **dois** requisitos somados (Resolução CD/ANPD nº 19/2024, art. 9º):
- hipótese do **art. 7º ou do art. 11**;
- **mecanismo** do **art. 33**.
! Ter consentimento para tratar não basta para transferir. E ter cláusulas-padrão não supre a falta de base legal.
# O que é transferência internacional
**Exportador** é o agente que transfere. **Importador** é o agente, no exterior ou organismo internacional, que recebe. Existe transferência quando um **agente** passa dados ou dá **acesso** a **outro agente** no exterior.
**Coleta internacional**: o agente estrangeiro colhe dados **direto do titular**. **Não** é transferência. A LGPD pode valer mesmo assim, se presente critério do art. 3º.
> Uma clínica em Curitiba contrata serviço de nuvem no exterior para guardar prontuários: transferência. Uma paciente em Curitiba se cadastra direto no site de hospital de Boston: coleta internacional.
Dar **acesso remoto** a partir de outro país também é transferir, ainda que o arquivo não mude de servidor.
Dados que vêm de fora e são tratados aqui seguem a LGPD. Escapam só o mero **trânsito**, sem comunicação com agente brasileiro, e o **retorno** ao país de origem, nas condições da decisão de adequação.
# Mecanismos do art. 33
- **Decisão de adequação**: país ou organismo com grau de proteção adequado, avaliado pela **ANPD**.
- **Garantias do controlador**: cláusulas contratuais **específicas**; cláusulas-**padrão**; **normas corporativas globais**; selos, certificados e códigos de conduta.
- **Cooperação jurídica** internacional entre órgãos de inteligência, investigação e persecução.
- **Proteção da vida** ou da incolumidade física.
- **Autorização** da ANPD.
- Compromisso em **acordo** de cooperação internacional.
- **Política pública** ou atribuição legal do serviço público, com publicidade.
- **Consentimento específico e em destaque**, com informação **prévia** sobre o caráter internacional, distinta de outras finalidades.
- Obrigação legal, contrato e exercício de direitos (art. 7º, II, V e VI).
**Não aparece** na lista o legítimo interesse. Ele pode ser base legal do tratamento, mas não é mecanismo de transferência.
# Adequação (art. 34)
A ANPD avalia: normas gerais e setoriais do destino; **natureza dos dados**; observância de princípios e direitos; medidas de segurança; **garantias judiciais e institucionais**; e outras circunstâncias. A adequação não significa lei idêntica à brasileira.
# Cláusulas-padrão
O texto está no **Anexo II** da resolução. Para valer, a adoção é **integral e sem alteração**. Podem integrar contrato específico ou mais amplo, inclusive por aditivo. As demais disposições do contrato **não podem** excluir, modificar ou contrariar as cláusulas.
O titular pode pedir a **íntegra**, observados segredos comercial e industrial. Prazo: **15 dias**.
O controlador publica em seu site, em **português** e linguagem simples: forma, duração e finalidade da transferência; **país de destino**; identificação e contatos; uso compartilhado; responsabilidades e medidas de segurança; direitos do titular.
# Cláusulas específicas e normas corporativas
**Cláusulas específicas** são exceção: servem quando as cláusulas-padrão não puderem ser usadas, por circunstâncias excepcionais e comprovadas. Dependem de **aprovação da ANPD**.
**Normas corporativas globais** servem a transferências **dentro do mesmo grupo ou conglomerado**. Também passam por aprovação. Uma **entidade responsável**, com sede no Brasil, responde por violação cometida por membro do grupo no exterior.
Mudanças nas garantias aprovadas devem ser **comunicadas** à ANPD (LGPD, art. 36).
~ A cláusula-padrão é modelo pronto, sem aprovação caso a caso. Já a cláusula específica e as normas corporativas exigem exame prévio. A banca inverte.
# Responsabilidade
Cabe ao **controlador** verificar se há transferência, se a lei brasileira se aplica e se existem base e mecanismo. O **operador** auxilia com informações. Os dois adotam medidas eficazes, compatíveis com o risco, e devem ser capazes de comprová-las.
# Questões comentadas
? E|A coleta de dados feita diretamente pelo site estrangeiro junto ao titular no Brasil configura transferência internacional.|É coleta internacional. Falta exportador. A LGPD pode se aplicar pelo art. 3º.
? E|As partes podem ajustar a redação das cláusulas-padrão às peculiaridades do contrato, sem perder a validade do mecanismo.|A adoção é integral e sem alteração.
? C|A transferência internacional exige, além de mecanismo do art. 33, hipótese legal do art. 7º ou do art. 11.|São requisitos cumulativos.
? E|O legítimo interesse é um dos mecanismos que autorizam a transferência internacional.|O art. 33, IX, remete apenas aos incisos II, V e VI do art. 7º.
? C|O consentimento para transferência deve ser específico, destacado e precedido de informação sobre o caráter internacional da operação.|Art. 33, VIII.`,
lgpd9:String.raw`# Segurança é dever, não promessa
Os agentes devem adotar medidas **técnicas e administrativas** aptas a proteger os dados (art. 46). A obrigação alcança **controlador e operador** e **qualquer pessoa** que intervenha em uma fase do tratamento, **mesmo após** o término (art. 47).
- **Técnicas**: criptografia, controle de acesso, autenticação em duas etapas, cópias de segurança.
- **Administrativas**: políticas, treinamento, contratos com fornecedores, gestão de perfis.
A proteção vale **desde a concepção** do produto até a execução (art. 46, § 2º). **Por padrão** significa entregar o serviço já na configuração mais protetiva.
# Quatro propriedades
A Resolução CD/ANPD nº 15/2024 define incidente como **evento adverso confirmado**, ligado à violação de:
- **Confidencialidade**: dado revelado a quem não devia.
- **Integridade**: dado alterado ou destruído indevidamente.
- **Disponibilidade**: dado inacessível a quem precisa.
- **Autenticidade**: origem ou autoria comprometida.
> Um programa malicioso bloqueia os prontuários de um hospital por dois dias. Nada vazou. Ainda assim, há incidente: violou-se a **disponibilidade**.
! Incidente não é sinônimo de vazamento nem de invasão. E-mail enviado à pessoa errada também é incidente.
# Todo incidente se comunica?
Não. Comunica-se o que possa acarretar **risco ou dano relevante**. A resolução pede **dois** elementos somados:
- poder **afetar significativamente** interesses e direitos fundamentais; **e**
- envolver **ao menos um** destes: dados **sensíveis**; de **crianças, adolescentes ou idosos**; **financeiros**; de **autenticação**; protegidos por **sigilo** legal, judicial ou profissional; ou em **larga escala**.
Afeta significativamente quando pode impedir o exercício de direitos ou o uso de serviço, ou causar dano material ou moral, como fraude, discriminação ou violação à integridade física.
# Prazos
- Comunicar **ANPD e titulares**: **3 dias úteis**, contados do **conhecimento, pelo controlador, de que o incidente afetou dados pessoais**. Lei específica pode fixar outro prazo para a ANPD.
- **Complementar** informações à ANPD: **20 dias úteis**, a contar da comunicação, com fundamentação.
- Juntar **declaração** de que os titulares foram avisados: até **3 dias úteis** após o fim do prazo.
- **Pequeno porte**: prazos em **dobro** (6 e 40 dias úteis).
- **Registro** do incidente: no mínimo **5 anos**, **mesmo do não comunicado**. A regra de guarda não se aplica do mesmo modo ao Poder Público, que segue a gestão documental própria.
Quem comunica é o **controlador**. O operador deve avisar o controlador. A comunicação à ANPD usa **formulário eletrônico** e é feita por meio do encarregado ou de representante.
# O que dizer
À **ANPD**: natureza e categoria dos dados, número de titulares, medidas de segurança antes e depois, riscos, motivos de eventual demora, medidas adotadas, datas, identificação dos agentes e causa, se conhecida.
Ao **titular**: linguagem **simples**, de forma **direta e individualizada**, se possível identificá-lo. Se não for, por meios de divulgação disponíveis, como o site, por no mínimo **três meses**. É boa prática incluir recomendações, como trocar a senha.
~ O texto legal fala em “prazo razoável”. O número de três dias úteis está na **resolução**. Se o item disser “segundo a LGPD, em três dias”, desconfie. E 72 horas é a regra **europeia**.
# O que a ANPD pode fazer
Verificar a **gravidade** e determinar **ampla divulgação** do fato e **medidas** para reverter ou mitigar. No juízo de gravidade, conta a prova de que os dados estavam **ininteligíveis** a terceiros, por exemplo com criptografia adequada (art. 48, § 3º).
Se descobrir incidente **não comunicado**, instaura procedimento de **apuração**. Comunicar não é confessar nem gera sanção automática. Omitir pode agravar.
Vazamento **individual** pode ser objeto de **conciliação direta** entre controlador e titular. Sem acordo, o controlador fica sujeito às penalidades (art. 52, § 7º).
> Sexta-feira, 18h: a loja confirma que 40 mil senhas foram copiadas. Dado de autenticação, em larga escala, com risco de fraude. Conta-se a partir de segunda. O prazo termina na quarta. Avisar “assim que concluirmos a perícia” é infração.
# Governança (art. 50)
Regras de boas práticas podem ser individuais ou por associações. O **programa de governança em privacidade** deve, no mínimo: demonstrar comprometimento; valer para **todos** os dados sob controle; adaptar-se à estrutura, escala e sensibilidade; ter salvaguardas baseadas em avaliação de riscos; buscar confiança do titular; integrar-se à governança geral; ter **plano de resposta a incidentes**; e atualizar-se com monitoramento contínuo.
Ter programa é **atenuante** na multa. Não é imunidade.
# Questões comentadas
? E|A indisponibilidade temporária dos dados, sem acesso de terceiros, não configura incidente de segurança.|Disponibilidade é uma das propriedades protegidas.
? E|O operador deve comunicar o incidente à ANPD em até três dias úteis.|O dever é do controlador. O operador o informa.
? C|O incidente não comunicado, por falta de risco relevante, deve ser registrado e mantido por no mínimo cinco anos.|Resolução 15/2024, art. 10.
? E|Basta que o incidente envolva dado sensível para que a comunicação seja obrigatória.|É preciso também que possa afetar significativamente interesses e direitos.
? C|A adoção de criptografia que torne os dados ininteligíveis a terceiros é considerada no juízo de gravidade.|LGPD, art. 48, § 3º.`,
lgpd10:String.raw`# Fiscalizar não é só punir
A Resolução CD/ANPD nº 1/2021 adota atuação **responsiva**: medidas proporcionais ao **risco** e à **postura** do regulado. São quatro atividades.
- **Monitoramento**: levantar informações.
- **Orientação**: guias, modelos, treinamentos, autoavaliação. **Não é sanção.**
- **Prevenção**: divulgação de informações, **aviso**, **solicitação de regularização** e **plano de conformidade**. **Não é sanção.** Descumprir permite avançar e é **agravante**.
- **Repressão**: processo sancionador.
! Não existe degrau obrigatório. Conforme a gravidade, a ANPD pode instaurar o processo sancionador **de imediato**, sem orientação ou prevenção antes.
Premissas: atuação baseada em **evidências e riscos**, **mínima intervenção**, estímulo à **conciliação direta** e prioridade à reparação pelo controlador.
A ANPD age de ofício, por programas periódicos, em coordenação com órgãos públicos ou em cooperação com autoridades estrangeiras.
# Processo sancionador, passo a passo
- **Procedimento preparatório**: facultativo, para averiguar indícios. Pode ser sigiloso.
- **Instauração**: de ofício, por monitoramento ou por requerimento. O despacho **não** admite recurso.
- **Auto de infração**: identificação, conduta e dispositivo.
- **Defesa**: **10 dias úteis**.
- **Instrução**: provas, inclusive emprestadas, com contraditório. Havendo prova nova, **10 dias úteis** para falar.
- **Relatório de instrução** e **decisão de primeira instância**, motivada, pela área de **fiscalização**.
- **Recurso** ao **Conselho Diretor**, em **10 dias úteis**, dirigido a quem decidiu. O Conselho é a instância **máxima**.
O interessado pode propor **termo de ajustamento de conduta**, que o Conselho Diretor decide. O processo **suspende-se após a assinatura** e é arquivado com o cumprimento **integral**.
**Terceiro interessado** com representatividade pode ser admitido, por decisão irrecorrível. Recebe o processo no estado em que está.
O texto da resolução ainda fala em **Coordenação-Geral** de Fiscalização. No novo Regimento (Resolução nº 36/2026), a área é a **Superintendência de Fiscalização**. Observe a fonte citada no item.
# As nove sanções do art. 52
- **Advertência**, com prazo para medidas corretivas.
- **Multa simples**: até **2% do faturamento** no Brasil, no último exercício, sem tributos, limitada a **R$ 50 milhões por infração**.
- **Multa diária**, com o mesmo limite.
- **Publicização** da infração, **depois** de apurada e confirmada.
- **Bloqueio** dos dados até a regularização.
- **Eliminação** dos dados.
- **Suspensão parcial do banco de dados**: até 6 meses, prorrogável por igual período.
- **Suspensão da atividade de tratamento**: até 6 meses, prorrogável por igual período.
- **Proibição** parcial ou total de atividades de tratamento.
As **três últimas** só cabem **depois** de imposta, **no mesmo caso**, ao menos uma de: multa simples, multa diária, publicização, bloqueio ou eliminação. **Advertência não serve** como sanção anterior. Se houver regulador setorial, ele é **ouvido**.
Ao **Poder Público** cabem todas, menos as **multas**. O dinheiro das multas vai ao **Fundo de Defesa de Direitos Difusos**. A aplicação das sanções da LGPD é **exclusiva** da ANPD, sem excluir as do CDC e outras leis.
# Dosimetria: Resolução nº 4/2023
**Gravidade**
- **Média**: pode afetar **significativamente** interesses e direitos.
- **Grave**: é média **e** tem ao menos um fator, como larga escala, vantagem econômica, risco à vida, dados sensíveis ou de crianças, adolescentes ou idosos, **falta de base legal**, discriminação ilícita ou prática sistemática. **Obstruir a fiscalização** é grave por si.
- **Leve**: residual.
**Agravantes** da multa
- Reincidência **específica** (mesmo dispositivo, 5 anos): 10% por caso, até 40%.
- Reincidência **genérica**: 5% por caso, até 20%.
- Medida de **orientação ou preventiva** descumprida: 20% cada, até 80%.
- Medida **corretiva** descumprida: 30% cada, até 90%.
**Atenuantes**
- **Cessar** a infração: 75% antes do preparatório; 50% até o processo; 30% até a decisão de primeira instância.
- **Boas práticas** e governança: 20%.
- **Mitigar** os efeitos: 20% antes do preparatório ou do processo; 10% entre o preparatório e o processo.
- **Cooperação ou boa-fé**: 5%.
Cessar porque **mandaram** não atenua. Os percentuais se **somam**. O ônus de provar atenuante é do **infrator**.
**Pagamento**: 20 dias úteis, em dobro para pequeno porte. Renunciar ao recurso e pagar no prazo dá **25%** de redução. Pagar **não impede** recorrer, mas aí não há o desconto da renúncia.
> Uma rede de clínicas vende dados de pacientes sem base legal. Pode afetar direitos de forma significativa, há dado sensível, vantagem econômica e ausência de base. Infração **grave**. Antes de qualquer procedimento, ela interrompe a venda por iniciativa própria: atenuante de 75%, sem apagar a infração.
# Critérios do art. 52, § 1º
Gravidade, boa-fé, vantagem, condição econômica, reincidência, grau do dano, cooperação, mecanismos internos, boas práticas, pronta correção e **proporcionalidade**. As sanções podem ser isoladas ou **cumulativas**, sempre com ampla defesa.
# Questões comentadas
? E|A advertência prévia é condição para a suspensão parcial do funcionamento do banco de dados.|A condição é sanção dos incisos II a VI. Advertência não conta.
? E|O aviso e o plano de conformidade são sanções administrativas de menor gravidade.|São medidas preventivas, sem natureza de sanção.
? C|A obstrução à atividade de fiscalização é, por si, infração grave.|Resolução 4/2023, art. 8º, § 3º, II.
? E|O cumprimento de ordem judicial que determina cessar a infração assegura a redução de 75% da multa.|Cessação por determinação não é atenuante.
? C|O recurso contra a decisão de primeira instância é julgado pelo Conselho Diretor, instância administrativa máxima.|Resolução 1/2021, art. 58.`,
lgpd11:String.raw`# Como chegamos aqui
A proteção de dados não nasceu em 2018. O Brasil tinha regras **setoriais**, espalhadas.
- **1988**: a Constituição protege intimidade e cria o **habeas data**.
- **1990**: o **CDC** regula bancos de dados e cadastros de consumo (art. 43).
- **1997**: a **Lei 9.507** regula o habeas data.
- **2011**: **Lei do Cadastro Positivo** e **LAI**.
- **2014**: **Marco Civil da Internet**, com proteção de dados como princípio.
- **2018**: **LGPD**, em agosto. Vigência em **setembro de 2020**; **sanções** a partir de **1º de agosto de 2021**.
- **2020**: o STF reconhece direito fundamental autônomo na **ADI 6.387**.
- **2022**: **EC 115** inclui o inciso LXXIX no art. 5º.
- **2025 e 2026**: **ECA Digital**; **Lei 15.352** transforma a ANPD em agência; novos decretos sobre o Marco Civil.
No mundo, costuma-se falar em **gerações** de leis: das primeiras, voltadas a grandes bancos estatais, às atuais, que combinam controle do titular com deveres de quem trata. A **Convenção 108** do Conselho da Europa, de 1981, e o **Regulamento Geral europeu**, aplicável desde 2018, são marcos. A LGPD se inspira no modelo europeu, mas **não é cópia**: prazos, bases e sanções diferem.
# Ciclo de vida
Pense no dado como algo que nasce, circula e deve acabar.
- **Coleta**: há base e finalidade? É o mínimo?
- **Retenção**: por quanto tempo, com que proteção?
- **Processamento**: o uso continua compatível?
- **Compartilhamento**: com quem, com que fundamento?
- **Eliminação**: ao término, salvo o art. 16.
Os princípios valem em **todas** as fases. A segurança continua **após** o fim do tratamento (art. 47). Mapear o ciclo é o primeiro passo para o registro das operações.
# Prestação de contas
**Accountability** é o dever de **demonstrar** conformidade. A LGPD oferece instrumentos.
**Registro das operações** (art. 37): dever do **controlador e do operador**, sobretudo se a base for **legítimo interesse**. Agente de pequeno porte pode fazer registro **simplificado**.
**Relatório de Impacto** (arts. 5º, XVII, e 38): documento do **controlador**. Descreve tratamentos que **podem gerar riscos** a liberdades e direitos e traz medidas, salvaguardas e mecanismos de mitigação. Conteúdo mínimo: **tipos** de dados, **metodologia** de coleta e de segurança e **análise** do controlador.
- A ANPD **pode determinar** sua elaboração.
- Pode **solicitá-lo** quando a base for legítimo interesse.
- **Deve solicitar** nas exceções de segurança pública e investigação (art. 4º, § 3º).
- Pode pedir ao **Poder Público** que publique relatórios (art. 32).
! O relatório é do **controlador**, e não do encarregado nem do operador. O encarregado orienta; o operador ajuda com informações.
> Uma rede de escolas quer usar câmeras com análise de emoção. Dados biométricos, de crianças, com tecnologia nova. O relatório deve vir **antes**. Se ele concluir que o risco não pode ser reduzido, a decisão correta é não fazer.
# Desde a concepção e por padrão
**Desde a concepção**: pensar a proteção no **projeto**, e não depois do problema (art. 46, § 2º). **Por padrão**: o usuário que nada configura já recebe a opção **mais protetiva**. A LGPD menciona expressamente a concepção; a ideia de padrão decorre dos princípios da necessidade e da prevenção e é **explícita** no ECA Digital.
# Governança
Regras de boas práticas podem ser criadas por controladores e operadores, sozinhos ou em **associações**. Devem ser publicadas e atualizadas, e a ANPD pode **reconhecê-las e divulgá-las** (art. 50, § 3º). Selos e certificações ajudam a demonstrar, mas não substituem o cumprimento.
# Tratamento irregular (art. 44)
É irregular o tratamento que **descumpre a legislação** ou **não oferece a segurança** que o titular pode esperar. Avaliam-se:
- o **modo** pelo qual é realizado;
- o **resultado** e os **riscos** razoavelmente esperados;
- as **técnicas disponíveis à época**.
Mede-se com a régua do tempo do fato. Não se exige tecnologia que ainda não existia. Mas usar proteção ultrapassada, quando já havia outra acessível, é falha.
~ Compare com o defeito do serviço no CDC (art. 14, § 1º). A semelhança é proposital e alimenta o debate sobre responsabilidade objetiva.
# Levar o caso à ANPD
**Petição de titular**: sobre dados próprios, **após** reclamação não resolvida pelo controlador. **Denúncia**: qualquer pessoa aponta possível infração. As duas são **requerimentos** e passam por análise de admissibilidade.
# Questões comentadas
? E|Antes da LGPD, não havia no Brasil norma que tratasse de bancos de dados pessoais.|Havia regras setoriais, como o CDC, a Lei do Cadastro Positivo e o Marco Civil.
? C|As sanções administrativas da LGPD só passaram a ser aplicáveis em agosto de 2021.|A vigência das demais regras começou em setembro de 2020.
? E|O relatório de impacto é documentação elaborada pelo encarregado para informar a ANPD.|É documentação do controlador.
? C|As técnicas de tratamento disponíveis à época são consideradas na avaliação da irregularidade.|Art. 44, III.
? E|O dever de manter registro das operações recai somente sobre o controlador.|Recai também sobre o operador (art. 37).`,
anpd:String.raw`# De órgão a agência
- **2018 a 2019**: criada como **órgão** da Presidência da República.
- **2022**: vira **autarquia de natureza especial**.
- **2026**: a **Lei 15.352**, de 25 de fevereiro, conversão da MP 1.317/2025, a transforma em **Agência** Nacional de Proteção de Dados e a inclui na **Lei das Agências** (Lei 13.848/2019, art. 2º, XII).
Hoje, é **autarquia de natureza especial, vinculada ao Ministério da Justiça e Segurança Pública**, com autonomia **funcional, técnica, decisória, administrativa e financeira**, patrimônio próprio, sede e foro no Distrito Federal (LGPD, art. 55-A).
! **Vinculada** não é **subordinada**. A Lei 13.848 afasta tutela e subordinação hierárquica. O ministro não reforma decisão da agência.
A lei transformou cargos vagos em **200 cargos** de Especialista em Regulação de Proteção de Dados, de nível superior. O curso de **formação** é etapa obrigatória do concurso, eliminatória e classificatória.
# Conselho Diretor
Órgão **máximo**, com **cinco** diretores, incluído o Diretor-Presidente.
- Escolhidos pelo **Presidente da República** e nomeados **após aprovação do Senado**.
- Brasileiros, **reputação ilibada**, nível **superior** e elevado conceito no campo de especialidade.
- Reuniões deliberativas se instalam com a **maioria absoluta** (Resolução nº 36/2026, art. 46).
- **Pedido de vista**: até 30 dias, prorrogáveis por igual período, uma vez. Suspende a deliberação, mas quem se sentir apto pode votar.
- **Pauta** publicada com antecedência mínima de **3 dias úteis**, salvo urgência.
# Mandatos: o ponto delicado
O art. 55-D, § 3º, da LGPD ainda diz **quatro anos**. A Lei 9.986/2000, das agências, diz **cinco anos**, sem recondução. Como resolver?
A Lei 15.352 dá o caminho:
- **Art. 12**: mandatos **em curso** são mantidos até o fim original. As nomeações seguintes observam a Lei 9.986, a LGPD e a Lei 13.848.
- **Art. 17**: os nomeados **a partir** da lei seguem a **transição** do art. 50 da Lei 13.848, para que os mandatos **não coincidam**.
~ O texto da LGPD não foi alterado nesse ponto. A leitura mais coerente é que se caminha para os cinco anos das agências, com transição. Mas isso é interpretação. Se o item disser “segundo a LGPD”, a resposta literal é **quatro anos**.
# Conselho Nacional (CNPD)
Órgão **consultivo**. Tem **23** representantes: 5 do Executivo federal; 1 do Senado; 1 da Câmara; 1 do CNJ; 1 do CNMP; 1 do Comitê Gestor da Internet; 3 da sociedade civil; 3 de instituições científicas; 3 de confederações sindicais do setor produtivo; 2 do setor empresarial; 2 do setor laboral.
- Representantes da sociedade: **2 anos**, com **uma** recondução. Não podem ser do Comitê Gestor da Internet.
- Participação **não remunerada**.
- Compete-lhe **propor** diretrizes, elaborar relatórios, sugerir ações, realizar estudos e debates. **Não decide nem pune.**
# O que a ANPD faz
Principais competências do art. 55-J:
- **Zelar** pela proteção de dados e **elaborar diretrizes** da política nacional.
- **Fiscalizar e sancionar**, com contraditório, ampla defesa e recurso.
- **Apreciar petições** de titulares, após reclamação não resolvida.
- **Editar regulamentos**, precedidos de **consulta e audiência públicas** e de **análise de impacto regulatório** (§ 2º).
- Realizar ou determinar **auditorias**, inclusive no Poder Público.
- Celebrar **compromisso** para eliminar irregularidade, nos termos da LINDB.
- Criar normas **simplificadas** para pequeno porte, startups e inovação.
- Decidir, na esfera administrativa, em caráter **terminativo**, sobre a interpretação da LGPD.
- **Cooperar** com autoridades de outros países.
Ao impor condicionantes ao setor privado, observa a **mínima intervenção** (§ 1º).
# Convivência com outros órgãos
As sanções da LGPD são **exclusivas** da ANPD, e suas competências **prevalecem**, em proteção de dados, sobre as correlatas de outros órgãos (art. 55-K). Mas ela deve **articular-se** com reguladores setoriais e manter **fórum permanente** de comunicação. Procon e Senacon continuam aplicando o CDC.
> Um banco vaza dados de clientes. A ANPD apura a infração à LGPD. O Banco Central cuida da segurança do sistema financeiro. O Procon pode agir pela relação de consumo. Cada um em sua lei, sem punir duas vezes pelo mesmo fundamento.
# Novas frentes
Além da LGPD, a ANPD atua:
- no **ECA Digital** (Lei 15.211/2025 e Decreto 12.880/2026), como autoridade administrativa de proteção de crianças e adolescentes no ambiente digital;
- no **Marco Civil** (Decretos 12.975 e 12.976/2026), quanto a deveres das plataformas e proteção de mulheres.
Por isso, o Regimento fala em “legislação sob a competência” da agência, e não só em LGPD.
# Estrutura no Regimento de 2026
A Resolução CD/ANPD nº 36, de 17 de dezembro de 2026, vigora a partir de **2 de janeiro de 2027**, antes da prova. A **Superintendência de Fiscalização** instaura o processo sancionador, decide em **primeira instância**, recebe incidentes e monitora. O **Conselho Diretor** julga recursos e fixa medidas preventivas com multa. Há também a área de **Regulação** e as demais superintendências.
# Questões comentadas
? E|A ANPD é órgão da administração direta, subordinado ao Ministério da Justiça e Segurança Pública.|É autarquia especial, apenas vinculada.
? C|Os regulamentos da ANPD devem ser precedidos de consulta e audiência públicas e de análise de impacto regulatório.|LGPD, art. 55-J, § 2º.
? E|O CNPD julga, em última instância administrativa, os recursos contra sanções.|É consultivo. Quem julga é o Conselho Diretor.
? C|Os mandatos em curso na data de vigência da Lei nº 15.352/2026 foram mantidos até o término original.|Art. 12.
? E|A competência da ANPD impede que órgão de defesa do consumidor aplique as sanções do CDC no mesmo caso.|A LGPD não substitui as sanções do CDC (art. 52, § 2º).`});
