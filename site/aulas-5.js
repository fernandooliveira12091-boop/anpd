// Aulas completas de ECA Digital, Marco Civil, Direito Digital, Regulação e Ética. Mesma marcação de aulas.js.
Object.assign(AULAS,{
eca1:String.raw`# De onde veio a lei
O ECA, de 1990, já protegia crianças e adolescentes, mas foi escrito antes das redes sociais. A **Lei 15.211/2025**, o **ECA Digital**, leva a **proteção integral** (Constituição, art. 227) para produtos e serviços digitais. Vigora desde **17 de março de 2026** (art. 41-A). O **Decreto 12.880/2026** a regulamenta, e a **ANPD** regula e fiscaliza.
A mudança de lógica é importante: em vez de só punir quem abusa, a lei exige que o **produto nasça seguro**.
# Quem está no alcance
Todo produto ou serviço de tecnologia da informação **direcionado** a crianças e adolescentes no país **ou de acesso provável** por eles, **não importa** onde a empresa esteja (art. 1º).
**Acesso provável** envolve:
- suficiente **probabilidade de uso e atratividade**;
- considerável **facilidade** de acesso e uso;
- significativo grau de **risco** à privacidade, à segurança ou ao desenvolvimento, sobretudo em serviços de interação social em larga escala.
! A frase “proibido para menores de 18” nos termos de uso não tira o serviço do alcance. O que conta é a realidade do uso.
**Criança**: até 12 anos incompletos. **Adolescente**: de 12 a 18. São os conceitos do ECA.
Ficam fora do conceito de produto ou serviço as **funcionalidades essenciais da internet**, como protocolos e padrões técnicos abertos.
> Uma rede de vídeos declara ser para adultos, mas metade dos usuários tem perfil de estudante do ensino fundamental, a música é infantil e o cadastro só pede uma data. O acesso é provável. Os deveres se aplicam.
# Fundamentos (art. 4º)
Proteção integral; **prevalência absoluta** de seus interesses; condição peculiar de pessoa em desenvolvimento; segurança contra violência; **autonomia e desenvolvimento progressivo**; proteção contra **exploração comercial**; Estatuto da Pessoa com Deficiência; **educação digital**; transparência e responsabilidade no tratamento de dados.
Repare: a lei não é só de proibição. O **melhor interesse** inclui privacidade, segurança e saúde, mas também **acesso à informação**, participação e **acesso significativo** às tecnologias (art. 5º, § 2º). Bloquear tudo também contraria a lei.
**Responsabilidade compartilhada**: família, sociedade, empresas e Estado. O dever da família de orientar não afasta o do fornecedor, e o do fornecedor não dispensa a família.
# Prevenir desde a concepção (art. 6º)
Os fornecedores tomam **medidas razoáveis**, desde a concepção e **durante** a operação, para prevenir e mitigar riscos de:
- exploração e abuso sexual;
- violência, intimidação sistemática virtual e assédio;
- indução a danos à saúde, como automutilação, suicídio e uso de substâncias;
- jogos de azar, apostas, tabaco, álcool e produtos proibidos;
- publicidade predatória, injusta ou enganosa;
- pornografia.
# Proteção por padrão (art. 7º)
O serviço opera, **sem o usuário fazer nada**, com o grau **mais elevado** de privacidade e proteção de dados. Reduzir a proteção exige informação clara e escolha consciente.
Fornecedores também devem (art. 8º):
- **gerenciar riscos** de recursos, funcionalidades e sistemas;
- avaliar conteúdo por **faixa etária**, conforme a classificação indicativa;
- impedir contato com conteúdo ilegal ou impróprio;
- evitar o **uso compulsivo**, desde a concepção e por padrão;
- informar a faixa etária no momento do acesso.
# Risco: identificar, avaliar, mitigar, monitorar
A abordagem é **baseada em risco**. As obrigações variam conforme o porte, o tipo de serviço e o grau de interferência do fornecedor no conteúdo (art. 39). Um **mapa de riscos** costuma agrupar em quatro contatos:
- **Conteúdo**: o que a criança vê.
- **Contato**: com quem fala.
- **Conduta**: o que faz ou sofre de outros.
- **Contrato ou consumo**: o que lhe é vendido ou coletado.
~ A divisão em quatro grupos é doutrinária e não está na lei. Serve para organizar resposta discursiva.
# Design manipulativo (Decreto, arts. 9º e 10)
**Incentivo ao uso excessivo**: ocultar pontos naturais de parada; acionar conteúdo **sem solicitação**; dar **recompensa por tempo** de uso; enviar notificações excessivas.
**Práticas manipulativas, enganosas ou coercitivas**: **obstrução** (dificultar sair ou cancelar); **exploração de vulnerabilidades** (pressão emocional, urgência fabricada); **prejuízo a direitos** (esconder controles de privacidade ou de supervisão).
# Inteligência artificial (Decreto, art. 11)
Ferramentas que geram conteúdo e interagem com crianças e adolescentes devem: ser **transparentes** quanto ao caráter automatizado; prevenir **manipulação comportamental**; avaliar **risco algorítmico** à segurança e à saúde; e adotar salvaguardas ao desenvolvimento.
Perigos próprios: apego a um “amigo” artificial, conselho perigoso dito com confiança, conteúdo sexualizado gerado por sistema.
# Questões comentadas
? E|O ECA Digital só alcança produtos criados especificamente para o público infantojuvenil.|Alcança também os de acesso provável.
? E|Empresa sem sede no Brasil não se sujeita à Lei nº 15.211/2025.|A lei se aplica independentemente da localização do fornecedor.
? C|A reprodução automática de vídeos sem solicitação do usuário é mecanismo de incentivo ao uso excessivo.|Decreto 12.880, art. 9º, parágrafo único, II.
? C|O melhor interesse da criança abrange o acesso à informação e o acesso significativo às tecnologias digitais.|Lei 15.211, art. 5º, § 2º.
? E|A configuração protetiva deve estar disponível no menu, cabendo aos pais ativá-la.|Deve vir ativada por padrão.`,
eca2:String.raw`# Por que aferir a idade
Não há como dar proteção adequada a quem não se sabe que é criança. Mas identificar todo mundo criaria **vigilância**. O sistema busca equilíbrio: saber a **faixa etária** com o **mínimo** de dados.
# Os termos
**Aferição de idade** é o **gênero**. Abrange:
- **Verificação**: confere a veracidade, com **alto grau de confiabilidade**. Exemplo: documento oficial ou credencial confiável.
- **Estimativa**: calcula idade **provável** a partir de característica, como traços do rosto. Trabalha com margem de erro.
- **Inferência**: **deduz** a partir de comportamento ou outros sinais, como padrão de uso.
**Sinal de idade** é a informação ou **credencial** que atesta idade ou faixa etária, sem revelar o resto.
**Autodeclaração** é a palavra do usuário, **sem evidência**.
! Verificar não é o mesmo que estimar. Item que trate a análise facial como “verificação” por si só ignora a exigência de alta confiabilidade.
# Quando cada uma serve
A exigência cresce com o **risco**.
- Conteúdo, produto ou serviço **proibido para menores de 18**: mecanismo **confiável** de verificação **a cada acesso**, **vedada a autodeclaração** (Lei, art. 9º). Vale para pornografia, apostas, álcool, armas e outros do art. 15 do Decreto.
- Serviço pornográfico: deve ainda **impedir contas** de crianças e adolescentes.
- Experiência **adequada à idade** em serviços gerais: medidas proporcionais (art. 10).
**Conteúdo impróprio** é o que pode trazer risco conforme a faixa etária. **Proibido** é o que a lei veda a todo menor de 18.
**Rede social** com conteúdo proibido tem duas saídas: criar **versão sem** esse conteúdo, dispensada a verificação, ou adotar verificação efetiva.
# Lojas e sistemas operacionais (art. 12)
Eles são a porta de entrada. Devem:
- aferir a idade ou faixa com medidas **proporcionais, auditáveis e seguras**;
- permitir supervisão parental;
- fornecer **sinal de idade** aos aplicativos, por interface segura, de forma **gratuita**;
- exigir **autorização dos responsáveis** para baixar aplicativos, **sem presumir** autorização no silêncio.
O fluxo: a loja pede a idade ao criar a conta; afere por método confiável; envia o sinal; o aplicativo **adapta** a experiência.
**Receber o sinal não isenta** o aplicativo. Ele mantém mecanismos próprios (art. 14, parágrafo único). Se houver **divergência**, vale a medida **mais protetiva**.
# Limites aos dados
- Uso **exclusivo** para aferir idade (art. 13). Perfil comportamental e publicidade: **vedados**.
- **Minimização** e vedação de compartilhamento **contínuo, automatizado e irrestrito**.
- **Sem rastrear** identidade nem histórico de acessos.
- Documento coletado: usa-se só a idade; a imagem **não** é armazenada.
- O usuário pode **contestar** a idade atribuída.
- **Inclusão e não discriminação**: um sistema que erra mais com pessoas negras viola a regra.
- Interoperabilidade, transparência e **auditabilidade**.
**Proporcionalidade** é a palavra-chave. Exigir reconhecimento facial para um aplicativo de tabuada seria excesso. Aceitar um clique em “tenho 18” para site pornográfico seria falta.
~ Críticos veem na verificação ampla um risco à liberdade de expressão e ao anonimato relativo dos adultos. A resposta da norma é vedar **vigilância massiva** (art. 34, § 1º) e preferir **credenciais** que atestam a faixa sem identificar a pessoa.
O Poder Público pode regular, **certificar** ou promover soluções, com consulta pública (art. 11). A ANPD disciplina a certificação.
> Um aplicativo de apostas usa a loja como única barreira e aceita qualquer conta com sinal “18+”. Um adolescente entra com o aparelho do pai. O sinal não isenta o aplicativo: a verificação confiável é exigida **a cada acesso**.
# Supervisão parental (arts. 16 a 18)
Ferramentas acessíveis, em português, que permitam:
- ver e gerenciar conta e privacidade;
- **restringir compras**;
- identificar **perfis de adultos** com quem a criança conversa;
- acompanhar e limitar o **tempo**;
- ativar e desativar salvaguardas.
Um **aviso visível** mostra que a supervisão está ativa. As configurações-padrão adotam o **mais alto** nível de proteção: restringir comunicação por não autorizados, limitar recursos que prolongam o uso, controlar recomendação personalizada e restringir **geolocalização**.
Contas de crianças e adolescentes de **até 16 anos** ficam **vinculadas** à conta de um responsável (art. 24). Sem conta de responsável, **não se pode reduzir** a proteção.
É vedado desenhar a interface para **enfraquecer** a supervisão.
**Autonomia progressiva**: a supervisão se ajusta à idade. Ler todas as mensagens de um adolescente de 16 anos não equivale a acompanhar uma criança de 7. Produto de **monitoramento infantil** deve informar a própria criança, em linguagem apropriada (art. 19).
# Questões comentadas
? E|A estimativa de idade por análise facial é espécie de autodeclaração.|É método de aferição que calcula a idade provável. Autodeclaração é informação do usuário sem evidência.
? E|Dados colhidos para verificar a idade podem ser reaproveitados para personalizar conteúdo educativo.|A finalidade é exclusiva.
? C|O silêncio dos pais diante do pedido de autorização para baixar aplicativo não equivale a consentimento.|Lei 15.211, art. 12, § 2º.
? C|Se o sinal de idade da loja divergir da aferição do próprio aplicativo, deve prevalecer a medida mais protetiva.|Decreto 12.880, art. 25, § 4º.
? E|A supervisão parental deve ter a mesma intensidade para todas as idades, por força da proteção integral.|Observa a autonomia progressiva.`,
eca3:String.raw`# Jogos eletrônicos
**Caixas de recompensa** (loot boxes): o jogador paga por item ou vantagem **aleatória**, sem conhecer o conteúdo. São **vedadas** em jogos direcionados a crianças e adolescentes ou de acesso provável por eles (art. 20). O mecanismo lembra o jogo de azar: recompensa imprevisível.
O Decreto permite que o jogo ofereça **versão sem** a caixa ou **bloqueie** a funcionalidade por padrão. Se quiser mantê-la, precisa **verificar a idade**.
**Interação entre usuários** (texto, voz, vídeo): vem **limitada por padrão**, para assegurar o consentimento dos responsáveis (art. 21).
A **classificação indicativa** informa também interação, microtransações, estímulo ao uso excessivo e práticas manipulativas.
# Publicidade
É **vedado** usar com crianças e adolescentes, para direcionar publicidade comercial:
- **perfilamento**;
- **análise emocional**;
- realidade **aumentada, estendida ou virtual** (art. 22).
Também se veda criar **perfis comportamentais** para esse fim, inclusive com dados da verificação de idade e dados **grupais e coletivos** (art. 26).
Perfilamento é qualquer tratamento para **avaliar aspectos** da pessoa e inferir comportamento, situação econômica, preferências.
O CDC continua valendo: é **abusiva** a publicidade que se aproveita da **deficiência de julgamento** da criança (art. 37, § 2º). O Decreto reforça a regra.
! A proibição mira o **direcionamento por perfil**. Publicidade contextual, sem perfilar o usuário, não é automaticamente vedada, mas segue sujeita ao CDC e às demais regras.
> Um aplicativo detecta, pela câmera, que a criança está triste e exibe propaganda de brinquedo “para animar”. É análise emocional para publicidade. Vedado, ainda que os pais tenham aceitado os termos.
# Exposição e monetização
- **Vedado** monetizar ou impulsionar conteúdo que retrate crianças e adolescentes de forma **erotizada** ou sexualmente sugestiva (art. 23).
- Vedado lucrar com exposição **vexatória ou degradante**.
- Conteúdo monetizado ou impulsionado que explore, de forma **habitual**, a imagem ou a **rotina** de criança ou adolescente exige **autorização judicial** (Decreto, art. 34, com o art. 149 do ECA). É a resposta aos **influenciadores mirins**. Sem ela, o fornecedor retira o conteúdo.
# Violências no ambiente digital
- **Aliciamento**: aproximação para fim sexual. Crime do **art. 241-D** do ECA, na redação da **Lei 15.487/2026**: vítima **menor de 14 anos**, por **qualquer meio**. Não se exige encontro.
- **Exploração e abuso sexual**: arts. 240 a 241-E do ECA. Produzir, vender, divulgar, **possuir** ou **simular**, inclusive com IA.
- **Cyberbullying**: intimidação sistemática virtual (CP, art. 146-A, parágrafo único).
- **Perseguição**: CP, art. 147-A.
- Adolescente que pratica o fato responde por **ato infracional**.
# Dois canais que a banca mistura
**Canal 1: conteúdo criminoso grave (art. 27).** Aparente exploração ou abuso sexual, sequestro e **aliciamento**. O fornecedor que **detecta** deve **remover e comunicar** às autoridades. Os relatórios vão ao **Centro Nacional de Triagem de Notificações**, na **Polícia Federal**. Os dados associados são **preservados** pelo prazo do Marco Civil, de seis meses, que pode ser ampliado.
**Canal 2: violação de direitos (arts. 28 a 30).** Conteúdos do art. 6º. O fornecedor **retira** após ser **comunicado**, **sem ordem judicial**. Podem notificar:
- a **vítima** ou seus representantes;
- o **Ministério Público**;
- autoridades **policiais**, no exercício de suas competências;
- **entidades** de defesa da criança, **habilitadas pela ANPD**, sem fins lucrativos e independentes.
O **conselho tutelar** provoca o Ministério Público para que este notifique.
A notificação deve **identificar** o conteúdo e o **notificante**. **Denúncia anônima é vedada** nesse canal. Ficam fora os conteúdos **jornalísticos** e os submetidos a **controle editorial**.
Quem publicou é informado do **motivo**, sabe se a análise foi **humana ou automatizada** e pode **recorrer**. O provedor também coíbe o **uso abusivo** de denúncias, que pode servir a censura ou perseguição.
~ O ECA Digital dispensa ordem judicial, enquanto o art. 19 do Marco Civil a exigia. Não há contradição: a lei especial e a tese do STF nos Temas 987 e 533 caminham no mesmo sentido para conteúdos graves contra crianças.
# Redes sociais
Além da **conta vinculada até 16 anos**, a rede deve ter regras específicas de tratamento de dados (art. 25). Se o serviço for impróprio, informa com destaque, restringe conteúdo que atraia crianças e melhora a verificação. Diante de **fundados indícios** de conta irregular, **suspende** o acesso e garante procedimento rápido para contestar.
# Questões comentadas
? E|A caixa de recompensa é permitida em jogo de acesso provável por adolescentes, se o preço for informado com clareza.|É vedada, independentemente de aviso.
? C|A notificação para retirada de conteúdo que viola direitos de crianças deve identificar o notificante.|Art. 29, § 2º: é vedada a denúncia anônima.
? E|Reportagem sobre violência escolar deve ser retirada após simples notificação de entidade habilitada.|Conteúdo jornalístico está excluído desse procedimento.
? C|O uso de análise emocional para dirigir publicidade a adolescentes é vedado.|Art. 22.
? E|O consentimento dos pais supre a autorização judicial para monetizar de modo habitual a rotina de uma criança.|O Decreto exige autorização judicial.`,
eca4:String.raw`# Transparência
Provedores de aplicações direcionadas ou de acesso provável, com **mais de 1 milhão** de usuários **nessa faixa etária**, publicam relatórios **semestrais**, em português (art. 31). Conteúdo mínimo:
- canais de denúncia e apuração;
- quantidade de **denúncias** e de **moderação**, por tipo;
- medidas para identificar **contas infantis** e atos ilícitos;
- aprimoramentos em proteção de dados e em **consentimento parental**;
- métodos e resultados das **avaliações de impacto** e do gerenciamento de riscos.
! Conta-se 1 milhão de usuários **crianças e adolescentes**, e não de usuários em geral.
Os provedores também dão **acesso gratuito a dados** para pesquisas sobre impactos nos direitos desse público, por instituições acadêmicas e afins, na forma da lei.
**Uso abusivo de denúncias**: regras claras, com notificação, recurso e prazos. As medidas vão da suspensão temporária da conta à comunicação às autoridades.
# Governança
- **Representante legal** no país, com poderes para receber citações e responder (art. 40).
- Tratamento de dados além do estritamente necessário: o controlador **mapeia riscos** e elabora **relatório de impacto**, partilhado com a autoridade quando requisitado (art. 16).
- Obrigações **moduladas** conforme funcionalidades, porte e grau de interferência (art. 39).
- Serviços com **controle editorial** e de conteúdo licenciado podem ser dispensados de parte dos deveres, **se** cumprirem condições: classificação indicativa, transparência etária, mediação parental e canal de denúncia.
- Embalagens de equipamentos com acesso à internet trazem **aviso** aos pais (art. 38).
# Quem regula
A **autoridade administrativa autônoma** é a **ANPD**, conforme o Decreto. Ela regulamenta e fiscaliza, com **assimetria** e abordagem **responsiva** (art. 34). A **classificação indicativa** é do **Ministério da Justiça**. A **triagem criminal** é da **Polícia Federal**. A política nacional tem **comitê intersetorial** ligado ao Ministério dos Direitos Humanos.
**Limite expresso**: a regulamentação não pode criar vigilância **massiva, genérica ou indiscriminada**.
# Sanções (art. 35)
- **Advertência**, com prazo de até **30 dias** para corrigir.
- **Multa simples**: até **10%** do faturamento do **grupo econômico no Brasil**, no último exercício. **Sem faturamento**, de **R$ 10 a R$ 1.000 por usuário** cadastrado. Teto: **R$ 50 milhões por infração**.
- **Suspensão temporária** das atividades.
- **Proibição** do exercício das atividades.
**Quem aplica:** advertência e multa, a **autoridade administrativa**. Suspensão e proibição, o **Poder Judiciário** (§ 5º). Se a empresa não cumprir, a Justiça manda **bloquear** por meio das operadoras de telecomunicações (§ 6º).
Critérios: gravidade e extensão do dano; reincidência; capacidade econômica; **finalidade social** do fornecedor e impacto sobre o fluxo de informações.
**Empresa estrangeira**: filial, sucursal, escritório ou estabelecimento no país responde **solidariamente** pela multa.
**Destino**: **Fundo Nacional para a Criança e o Adolescente**, por cinco anos.
**Falha isolada ou residual**, própria do estado da técnica, **não** gera penalidade pelas obrigações do art. 27 (Decreto, art. 40). A punição mira a falha **reincidente** nos mecanismos.
# Três leis, três tabelas
É o quadro que mais rende itens.
- **LGPD**: multa até **2%** do faturamento, teto de R$ 50 milhões por infração. Suspensão e proibição pela **ANPD**. Destino: **Fundo de Direitos Difusos**.
- **ECA Digital**: até **10%**, teto de R$ 50 milhões. Suspensão e proibição pelo **Judiciário**. Destino: **Fundo da Criança**.
- **Marco Civil** (art. 12): até **10%**, **sem teto** em reais no texto. Prevê suspensão e proibição das atividades de coleta e tratamento do art. 11.
> Um jogo mantém loot boxes para crianças e vende os dados delas. Há infração ao ECA Digital (art. 20) e à LGPD (falta de base e de melhor interesse). As sanções vêm de leis diferentes, com critérios e destinos próprios. Deve-se respeitar a proporcionalidade e evitar punir duas vezes o **mesmo** fundamento.
~ Discute-se se a ANPD poderia, com base na LGPD, suspender o **tratamento de dados** de uma plataforma, efeito próximo ao de suspender a atividade. São medidas distintas. A da LGPD atinge o tratamento; a do ECA Digital, a atividade, e depende do juiz.
# Questões comentadas
? E|A ANPD pode, após processo administrativo, proibir as atividades de plataforma que descumpra o ECA Digital.|Pelo ECA Digital, suspensão e proibição cabem ao Judiciário.
? C|Na ausência de faturamento, a multa do ECA Digital pode ser calculada por usuário cadastrado.|De R$ 10 a R$ 1.000, com o teto legal.
? E|As multas do ECA Digital são destinadas ao Fundo de Defesa de Direitos Difusos.|Esse é o destino das multas da LGPD.
? E|Todo provedor com mais de um milhão de usuários, de qualquer idade, deve publicar o relatório semestral.|O número se refere a usuários crianças e adolescentes.
? C|A filial brasileira responde solidariamente pela multa imposta à empresa estrangeira.|Art. 35, § 2º.`,
mci1:String.raw`# O que o Marco Civil regula
A **Lei 12.965/2014** fixa princípios, garantias, direitos e deveres para o uso da internet no Brasil. Costuma ser chamada de “constituição da internet”, por ser geral e principiológica. É lei **ordinária**.
# Dois tipos de provedor
Quase todos os itens dependem desta distinção.
- **Provedor de conexão**: leva o usuário à rede. Guarda **registros de conexão**: data, hora, duração e IP.
- **Provedor de aplicações**: oferece funcionalidades, como rede social, e-mail e banco pela internet. Guarda **registros de acesso à aplicação**: data e hora de uso, a partir de um IP.
Prazos de guarda, em **sigilo** e ambiente controlado:
- **Conexão: 1 ano** (art. 13). Dever **intransferível** a terceiros.
- **Aplicação: 6 meses** (art. 15), para **pessoa jurídica** que atua de forma organizada, profissional e com **fins econômicos**.
O provedor de conexão **não pode** guardar registros de acesso a **aplicações** (art. 14). Assim, quem fornece a rede não monta o histórico de navegação.
A autoridade policial, administrativa ou o Ministério Público pode pedir **cautelarmente** a guarda por prazo **maior**. Tem então **60 dias** para pedir a ordem judicial. Se não pedir, ou se for negada, o pedido perde eficácia.
O **Decreto 12.975/2026** incluiu na guarda do IP a **porta lógica de origem**, quando necessária para identificar o terminal. Hoje, vários usuários dividem o mesmo IP; sem a porta, não se sabe quem era.
! Troque os prazos e o item fica errado. Mnemônico: **conexão** é a base e dura mais, **um ano**.
# Acesso aos registros
**Registros** e **conteúdo de comunicações**: só com **ordem judicial**. **Dados cadastrais** (qualificação pessoal, filiação e endereço): autoridades administrativas com **competência legal** podem requisitar **sem** ordem (art. 10, § 3º).
O pedido judicial de registros (art. 22) deve trazer, sob pena de inadmissibilidade:
- **fundados indícios** do ilícito;
- **justificativa motivada** da utilidade;
- **período** a que se referem.
> Uma vítima de fraude quer saber quem criou um perfil falso. Primeiro, pede à rede social o IP e a porta do acesso. Depois, ao provedor de conexão, quem usava aquele IP. Os dois passos dependem de ordem judicial e de rapidez: em seis meses, o primeiro registro pode sumir.
# Neutralidade da rede (art. 9º)
Quem transmite, comuta ou roteia trata **de forma isonômica** todos os pacotes, sem distinção de **conteúdo, origem, destino, serviço, terminal ou aplicação**.
Exceções:
- **requisitos técnicos indispensáveis**;
- priorização de **serviços de emergência**.
A regulamentação é do **Presidente da República**, ouvidos o **Comitê Gestor da Internet** e a **Anatel**. Mesmo na exceção, exige-se não causar dano, agir com proporcionalidade, transparência e isonomia, e não praticar conduta anticoncorrencial.
**Vedado** bloquear, monitorar, filtrar ou **analisar o conteúdo** dos pacotes.
Vender velocidades diferentes **não** fere a neutralidade. O que se veda é tratar pior um serviço por ser concorrente.
~ O acesso patrocinado, em que certo aplicativo não desconta da franquia, é polêmico. Uns veem violação da isonomia; outros, prática comercial lícita se não houver degradação do restante. A lei não o menciona pelo nome.
# Aplicação da lei brasileira (art. 11)
Basta que **um** ato de coleta, armazenamento, guarda ou tratamento ocorra **no Brasil**. Vale para empresa **estrangeira** que oferte serviço ao público brasileiro **ou** tenha integrante do grupo com estabelecimento aqui. Para comunicações, basta que **um** terminal esteja no país.
# Sanções (art. 12)
Por violar os arts. 10 e 11: advertência; **multa de até 10%** do faturamento do grupo no Brasil; **suspensão temporária**; **proibição** das atividades. Isoladas ou cumulativas. Filial responde **solidariamente**.
Não confunda com o ilícito do usuário. Essas sanções punem o provedor que desrespeita a proteção de registros, dados e comunicações.
# Provedor de aplicação: o que não pode guardar
Registros de acesso a **outras** aplicações, sem consentimento prévio; e dados **excessivos** em relação à finalidade consentida (art. 16).
# Questões comentadas
? E|O provedor de conexão deve guardar os registros de acesso a aplicações por seis meses.|É vedado que os guarde. O dever é do provedor de aplicações.
? E|A autoridade administrativa com competência legal precisa de ordem judicial para obter dados cadastrais do usuário.|Art. 10, § 3º, dispensa.
? C|O pedido judicial de registros deve indicar o período a que se referem.|Art. 22, III.
? E|A oferta de planos com velocidades distintas viola a neutralidade da rede.|Neutralidade trata do tráfego sem discriminar pacotes. Não impede planos diferentes.
? C|A guarda da porta lógica de origem, quando necessária para identificar o terminal, integra o dever de guarda dos provedores.|Decreto 8.771/2016, art. 15-A, incluído em 2026.`,
mci2:String.raw`# O ponto de partida: art. 19
O provedor de **conexão** não responde por conteúdo de terceiros (art. 18). Quanto ao provedor de **aplicações**, o art. 19 previa: só responde se **descumprir ordem judicial específica**. O objetivo era evitar censura privada.
O art. 21 já trazia exceção: **nudez e atos sexuais** divulgados sem autorização. Basta **notificação** da pessoa envolvida.
# O que o STF decidiu
Nos **Temas 987 e 533**, julgados em 2025, o STF declarou a **inconstitucionalidade parcial e progressiva** do art. 19. A regra geral de exigir ordem judicial não protege de modo suficiente direitos fundamentais e a democracia. **Parcial**: o artigo continua valendo em algumas hipóteses. **Progressiva**: reconhece-se que a mudança tecnológica alterou o quadro.
A tese tem efeitos **para a frente**. O **Decreto 12.975/2026** a detalhou, alterando o Decreto 8.771/2016.
# O mapa dos regimes
**1. Ordem judicial (art. 19 permanece)**
- crimes e ilícitos **contra a honra**;
- **e-mail**; **mensagens interpessoais**; **reuniões fechadas** por vídeo ou voz.
Quanto à honra, a plataforma **pode** remover por notificação, mas só **responde** se descumprir ordem. **Replicação idêntica** de fato já reconhecido como ofensivo por decisão judicial: todos os provedores removem após notificação, **sem nova ordem**.
**2. Notificação extrajudicial**
Crimes e atos ilícitos em geral, inclusive **contas denunciadas como falsas**. Notificado, o provedor avalia. Se mantiver conteúdo ilícito, responde, **salvo dúvida razoável** justificada.
**3. Presunção de responsabilidade**
**Anúncios, impulsionamentos pagos** e **redes artificiais** de distribuição, como robôs. **Independe de notificação**. É presunção **relativa**: cai se o provedor provar que atuou com diligência e em tempo razoável.
**4. Dever de cuidado e falha sistêmica**
Conteúdos **gravíssimos**, no art. 16-B: terrorismo; induzimento a suicídio ou automutilação; discriminação; crimes contra a **mulher**; crimes sexuais contra **vulneráveis** e graves contra **crianças e adolescentes**; **tráfico de pessoas**; crimes contra o **Estado Democrático de Direito**. O provedor responde se houver **falha sistêmica**: não comprova medidas adequadas de prevenção ou remoção, com o nível de segurança possível conforme a técnica. Conteúdo **isolado** não prova falha sistêmica; nesse caso, vale o regime de notificação.
**5. Marketplace**: aplica-se o **CDC**.
! Não há responsabilidade **objetiva** pelo conteúdo de terceiros. A tese pede culpa, presumida em alguns casos, ou falha sistêmica.
> Um golpe com imagem falsa de ministro circula como **anúncio pago**. A plataforma alega que ninguém a notificou. Não basta: em anúncio, a responsabilidade é presumida. Se o mesmo vídeo fosse publicação comum, valeria a notificação.
> Um deputado é chamado de “ladrão” em postagem. É ofensa à honra. A plataforma pode avaliar o pedido dele, mas só responde se descumprir ordem judicial.
# Deveres dos provedores (art. 16-A)
- **sede e representante legal** no país, na forma de pessoa jurídica;
- **canal de denúncia** permanente e acessível;
- medidas contra **redes artificiais** de conteúdo ilícito;
- segurança e transparência.
Também: gerir **riscos sistêmicos** (art. 16-C); guardar dados de **anúncios por 1 ano** após o fim da veiculação; ter termos de uso com sistema de **notificações**, **devido processo** e **relatório anual** de transparência (art. 20-A). Encaminham ao Poder Público informações sobre crimes identificados.
# Notificação e devido processo
A notificação deve, **sob pena de nulidade**, identificar a conduta, o **conteúdo específico** e o **notificante**. O provedor **confirma**, **avalia** e **decide com fundamento específico**, comunicando os dois lados e abrindo **contestação**. Leva em conta contexto, liberdade religiosa, crítica, **sátira e paródia**. E coíbe o uso abusivo das denúncias.
**Publicidade enganosa**: o conteúdo que não se identifica claramente como anúncio é considerado publicidade enganosa. Podem notificar os órgãos de defesa do consumidor; se envolver política pública, a **AGU**.
# O papel da ANPD
O art. 19-A lhe dá **regulação, fiscalização e apuração** de infrações. Ela examina o **sistema**, com supervisão periódica. **Não pode**:
- notificar provedor para **moderar conteúdo isolado**;
- punir com base **só** na manutenção ou remoção de um conteúdo.
Pode fixar critérios **diferenciados** conforme porte, risco e interferência.
~ Defensores veem no arranjo a correção de um incentivo ruim: antes, a plataforma lucrava com o ilícito e esperava o juiz. Críticos temem remoção excessiva por medo de responder. Os filtros são a dúvida razoável, a contestação e o tratamento próprio da honra.
# Questões comentadas
? E|O STF declarou a inconstitucionalidade integral do art. 19 do Marco Civil da Internet.|Foi parcial e progressiva.
? C|Em anúncio pago com conteúdo ilícito, a responsabilidade do provedor é presumida, ainda que não tenha havido notificação.|Decreto, art. 16-L. A presunção é relativa.
? E|A ANPD pode determinar a remoção de postagem específica considerada ilícita.|É vedada a notificação para moderar conteúdo isolado.
? C|Nos serviços de mensageria, quanto às comunicações interpessoais, mantém-se a exigência de ordem judicial.|Art. 16-J, II, com o art. 16-O.
? E|A permanência de um único vídeo de conteúdo discriminatório basta para caracterizar falha sistêmica.|Conteúdo isolado não a caracteriza por si só.`,
mci3:String.raw`# Por que um decreto próprio
A violência contra a mulher ganhou formas digitais: exposição íntima, perseguição, ataques coordenados, montagens com inteligência artificial. O **Decreto 12.976/2026** fixa diretrizes de proteção e deveres dos provedores. A regulação e a fiscalização são da **ANPD** (art. 14). Entrou em vigor **60 dias** após a publicação.
# Princípios (art. 2º)
- **Não discriminação** em razão da condição do sexo feminino.
- **Centralidade da vítima**: acolhimento, preservação de provas, canais acessíveis.
- **Proteção de dados e privacidade**.
- **Não revitimização**: nem autoridades nem provedores devem expor a mulher de novo.
- **Discriminação múltipla** como fator que **agrava** a violência: raça, deficiência, idade, orientação.
# Conceitos (art. 3º)
**Conteúdo íntimo**: imagem, vídeo, áudio, texto ou combinação que exponha **nudez, seminudez, ato sexual ou contexto sexualizante**, **ainda que** produzido ou manipulado por **inteligência artificial**. O deepfake está dentro.
**Violência contra mulheres em ambiente digital**: crime ou ilícito, em razão da condição do sexo feminino, que cause morte, dano ou sofrimento físico, sexual, psicológico, **político** ou econômico. Inclui, entre outros:
- violência **doméstica**, inclusive psicológica, por meio digital;
- violência **política** contra candidatas ou mandatárias (Código Eleitoral, art. 326-B);
- **ameaça**, **perseguição** (CP, art. 147-A) e **violência psicológica** (art. 147-B), inclusive com uso de IA;
- divulgação de cena íntima **sem consentimento** (art. 218-C);
- **registro** não autorizado (art. 216-B), inclusive por montagem;
- importunação sexual;
- difusão de ódio ou aversão às mulheres.
# Os prazos: o centro da prova
- **Conteúdo íntimo**: até **2 horas**, contadas da notificação (art. 7º, § 1º). É a regra **permanente**.
- **Manifestamente ilegal**, dos crimes do art. 4º: **6 horas**. Regra **transitória**, até a regulamentação.
- **Demais casos** de violência contra a mulher: **24 horas**. Também transitória.
- **Contestação**: até **24 horas** para restaurar ou manter e comunicar.
Nos prazos de 6 e 24 horas, o provedor **remove ou comunica o fundamento** para não remover.
! Duas horas vale só para **conteúdo íntimo**. A banca vai estender o prazo a qualquer ofensa.
# Quem pode notificar
No conteúdo íntimo: a **vítima** ou seu **representante**. Em representação dela, podem agir advogado constituído, autoridades **policiais**, Ministério Público (Federal, estaduais e do DF) e **Defensorias**.
O provedor retira de **toda a aplicação** e **marca digitalmente**, para bloquear o reenvio. Mantém espaço **específico, permanente, gratuito, destacado** e de fácil acesso, com confirmação e acompanhamento.
Na notificação de conteúdos em geral, deve aparecer o aviso da Central de Atendimento à Mulher, o **Ligue 180**.
> Às 14h, uma defensora pública notifica um aplicativo sobre vídeo íntimo falso, feito com IA, de sua assistida. O provedor tem até as 16h. Deve remover em toda a plataforma e impedir o reenvio. Alegar que “é montagem” não ajuda: o conceito inclui conteúdo manipulado.
# Ataques coordenados (art. 8º)
O provedor adota medidas técnicas para **reduzir alcance e visibilidade**, **de ofício**, **sem** depender de denúncia. Há **prioridade** em casos de **violência política** e quando a vítima tem exposição pública pelo trabalho, como **jornalistas**.
Repare na diferença: conteúdo íntimo depende de **notificação**; ataque coordenado exige ação **espontânea**.
# Inteligência artificial (arts. 9º e 10)
**Vedado** aos provedores gerar ou modificar **conteúdo íntimo de terceiro** com IA ou recurso semelhante. Ferramentas de IA devem **identificar e bloquear** pedidos com esse fim. A implementação é escalonada, conforme volume de acessos e risco.
# Falha sistêmica (art. 4º)
Vale a lógica do Decreto 12.975. O provedor responde se não comprovar medidas adequadas de prevenção ou remoção contra a circulação **massiva** de crimes contra mulheres. Conteúdo **isolado** não basta. Havendo **dúvida razoável** sobre a ilicitude, pode manter, com justificativa.
~ O art. 21 do Marco Civil já previa remoção de nudez por notificação do participante, “de forma diligente”, sem prazo em horas. O Decreto o detalha: define o prazo, amplia quem notifica e inclui conteúdo sintético. Pode-se discutir se o regulamento foi além da lei. A defesa se apoia na tese do STF sobre dever de cuidado e em proteger melhor a vítima.
# Questões comentadas
? E|O provedor deve remover em até duas horas qualquer conteúdo ofensivo a mulheres.|O prazo se refere a conteúdo íntimo. Os demais têm prazos de 6 ou 24 horas, na regra transitória.
? C|Imagem de nudez produzida por inteligência artificial enquadra-se no conceito de conteúdo íntimo.|Art. 3º, I.
? E|A redução do alcance de ataque coordenado depende de notificação da vítima.|O provedor deve agir de ofício (art. 8º, § 1º).
? C|A Defensoria Pública pode notificar o provedor, em representação da vítima, para retirada de conteúdo íntimo.|Art. 7º, § 3º.
? E|Removido o conteúdo íntimo do perfil em que foi publicado, encerra-se o dever do provedor.|Deve retirá-lo de toda a aplicação e bloquear o reenvio.`,
dig2:String.raw`# Direito digital
Não é um ramo fechado, com código próprio. É o estudo do Direito aplicado a relações mediadas por tecnologia.
- **Multidisciplinar**: reúne vários ramos do Direito, como Civil, Penal, Consumidor e Administrativo.
- **Interdisciplinar**: dialoga com outras ciências, como computação, economia e comunicação.
A **sociedade da informação** tem o dado como recurso central. Quatro desafios se repetem: a **velocidade** supera a da lei; o alcance é **sem fronteira**; a **prova** é volátil; e o poder se **concentra** em poucas plataformas. Daí a preferência por normas **principiológicas** e por regulação técnica.
# Marco Civil: base
**Fundamento**, no caput do art. 2º: **respeito à liberdade de expressão**. Também: escala mundial da rede; direitos humanos e cidadania digital; pluralidade e diversidade; **abertura e colaboração**; livre iniciativa, livre concorrência e defesa do consumidor; e **finalidade social** da rede.
**Princípios**, no art. 3º: liberdade de expressão; proteção da **privacidade**; proteção dos **dados pessoais**, na forma da lei; **neutralidade**; estabilidade e segurança; **responsabilização** dos agentes; natureza **participativa**; e liberdade dos modelos de negócio.
**Objetivos**, no art. 4º: acesso de todos; acesso à informação e ao conhecimento; inovação; **padrões abertos**.
! Privacidade e proteção de dados são **princípios**. O **fundamento** do caput é a liberdade de expressão. A banca inverte.
# Direitos do usuário (art. 7º)
O acesso à internet é **essencial ao exercício da cidadania**.
- **Intimidade e vida privada** invioláveis, com indenização.
- **Fluxo** das comunicações: sigilo, salvo **ordem judicial, na forma da lei**.
- **Comunicações armazenadas**: sigilo, salvo **ordem judicial**.
- **Conexão não suspensa**, salvo por débito **diretamente** decorrente de sua utilização.
- **Qualidade** contratada mantida.
- Dados não fornecidos a terceiros, salvo **consentimento livre, expresso e informado** ou previsão legal.
- **Exclusão** definitiva dos dados, a pedido, ao término da relação, ressalvadas guardas obrigatórias.
- Aplicação do **CDC** nas relações de consumo.
- **Acessibilidade**.
Compare fluxo e armazenamento. Interceptar conversa **em curso** segue a Lei 9.296/1996, só para fim **penal**. Obter mensagens **já guardadas** pede ordem judicial, mas não se limita à esfera penal da mesma forma.
**Cláusulas nulas** (art. 8º): as que ofendam o sigilo das comunicações; as de contrato de **adesão** que não ofereçam o **foro brasileiro** para serviços prestados no Brasil.
# Responsabilidade civil no digital
Regra do Código Civil: **subjetiva** (arts. 186 e 927). **Objetiva** quando a lei prevê ou a atividade cria risco. No **consumo**, objetiva. Entre particulares, exige-se culpa.
Quem publica responde **diretamente** pelo que publica. Compartilhar pode gerar responsabilidade quando a pessoa **adere** ao conteúdo ofensivo e amplia o dano. O provedor segue o regime próprio.
> Um cliente insatisfeito escreve “o serviço atrasou e não me devolveram o dinheiro”, com comprovante. É crítica protegida. Se acrescenta “o dono é ladrão e foragido”, sem base, passa à ofensa.
# Inteligência artificial e dados
Sistemas de IA **aprendem** com dados e **produzem** decisões, previsões ou conteúdo. A LGPD incide nas duas pontas.
**No treinamento**: qual é a base legal? Dado público não é livre. A finalidade original comporta esse uso? Há dado sensível ou de criança? Pode-se anonimizar?
**No uso**: valem finalidade, necessidade, transparência, qualidade e **não discriminação**. Decisão tomada **unicamente** por tratamento automatizado abre direito de **revisão** (LGPD, art. 20).
Riscos que a banca cobra:
- **Viés**: dado histórico injusto repete a injustiça.
- **Opacidade**: não se sabe por que o sistema decidiu.
- **Alucinação**: resposta falsa com aparência de certeza.
- **Reidentificação** e vazamento de dados do treino.
- **Automatismo**: a pessoa confia demais na máquina.
**Governança** em etapas: mapear usos; **classificar risco**; elaborar relatório de impacto; testar com grupos diversos; documentar; manter **supervisão humana** efetiva; monitorar e corrigir; prestar contas.
~ Regulação por risco impõe mais deveres a usos mais perigosos, como crédito, saúde e segurança. Alternativas são regras setoriais ou princípios gerais. Até a data da conferência deste site, o edital não cita lei geral de IA: ancore a resposta na **LGPD**, no **ECA Digital** e nos decretos de 2026.
# IA, crianças e recomendação
**Sistema de recomendação** escolhe o que aparece a seguir. **Perfilamento** infere características. **Publicidade direcionada** usa o perfil para vender. Para crianças e adolescentes, perfilar para publicidade é **vedado**, a recomendação personalizada deve poder ser **desativada**, e ferramentas de IA precisam avisar que são **automatizadas** (Decreto 12.880, art. 11).
O perigo está na soma: um sistema que maximiza tempo de tela, com perfil detalhado, diante de quem ainda não desenvolveu autocontrole.
# Questões comentadas
? E|A proteção de dados pessoais é o fundamento da disciplina do uso da internet no Brasil, segundo o caput do art. 2º do Marco Civil.|É a liberdade de expressão. Proteção de dados é princípio.
? E|A conexão pode ser suspensa em razão de débito do usuário com serviço de televisão contratado no mesmo pacote.|Só por débito diretamente decorrente da utilização da conexão.
? C|É nula a cláusula de contrato de adesão que impõe exclusivamente foro estrangeiro para serviço prestado no Brasil.|Art. 8º, parágrafo único, II.
? C|O treinamento de sistema de inteligência artificial com dados pessoais constitui tratamento sujeito à LGPD.|O conceito de tratamento abrange coleta, uso e processamento.
? E|Dados pessoais disponíveis publicamente na internet podem ser usados livremente para treinar sistemas de inteligência artificial.|Devem ser observados a finalidade, a boa-fé, o interesse público e os direitos do titular.`,
reg1:String.raw`# Por que o Estado intervém
O mercado costuma alocar bem os recursos, mas falha em situações conhecidas. **Regular** é influir, por regras e incentivos, no comportamento dos agentes para corrigir falhas ou alcançar fins sociais. A Constituição chama o Estado de **agente normativo e regulador** (art. 174).
- **Regulação econômica**: preço, entrada, qualidade, concorrência.
- **Regulação social**: saúde, segurança, ambiente, direitos. A proteção de dados fica mais perto daqui, embora afete a concorrência.
# Falhas de mercado
**Externalidade**: efeito sobre terceiros **não refletido no preço**. Negativa: poluição. Positiva: vacina. No tema do edital, uma empresa que economiza em segurança transfere o custo do vazamento às pessoas.
**Assimetria de informação**: uma parte sabe mais.
- **Seleção adversa**: **antes** do contrato. Quem compra não distingue o bom do ruim, e os piores permanecem. É o mercado de carros usados, estudado por **Akerlof**.
- **Perigo moral**: **depois** do contrato. A parte muda de comportamento por estar protegida. O segurado que deixa de trancar o carro.
**Poder de mercado**: um agente controla preço ou acesso. Causas: **barreiras de entrada**, custos afundados, patentes, controle de insumo e **efeitos de rede**, em que o serviço vale mais quanto mais gente usa.
**Monopólio natural**: uma única empresa atende a demanda a custo menor do que várias, por causa de **custos fixos** altos e economia de escala. Redes de água e de energia.
**Bens públicos e comuns**: classificam-se por dois critérios.
- **Rival**: o uso de um reduz o do outro. **Excludente**: dá para impedir quem não paga.
- **Privado**: rival e excludente. Comida.
- **Público**: não rival e não excludente. Defesa nacional, iluminação pública. Gera o **carona**.
- **Comum**: rival e não excludente. Peixe no mar. Leva à **tragédia dos comuns**.
- **De clube**: não rival e excludente. TV por assinatura.
! Bem **público**, aqui, é conceito **econômico**. Não significa bem pertencente ao Estado. Um hospital estatal lotado é rival e excludente.
> Uma rede social conhece cada hábito do usuário, que não sabe o que é coletado. Há assimetria de informação. O vazamento atinge também contatos que nunca usaram a rede: externalidade. E ninguém sai, porque todos os amigos estão ali: efeito de rede.
# O Estado também falha
Existir falha de mercado **não** basta para intervir. É preciso que a intervenção melhore o resultado. **Falhas de governo**:
- **captura**: o regulador serve ao regulado;
- **informação insuficiente** do próprio Estado;
- **custo** maior que o benefício;
- **efeitos não previstos**;
- interesse de **curto prazo** e rigidez burocrática.
# Teorias
- **Interesse público**: o Estado regula para corrigir falhas e proteger a coletividade.
- **Econômica da regulação, ou da captura**: **George Stigler** sustenta que a indústria **demanda** a regulação e a obtém em seu favor. Grupos **pequenos e organizados** vencem grupos grandes e dispersos. **Peltzman** ampliou o modelo.
- **Escolha pública**: agentes públicos também têm interesses próprios.
- **Agente e principal**: o principal (sociedade, regulador) delega ao agente (agência, empresa), que tem **interesses divergentes e mais informação**. Solução: **incentivos, monitoramento** e transparência.
Contra a captura, a lei usa mandato fixo, **quarentena**, vedações a dirigentes, consulta pública, transparência e controle externo.
~ Captura não é o mesmo que corrupção. Pode ocorrer sem ilícito: convivência constante, dependência de informação do setor, passagem de profissionais entre os dois lados.
# Regular, desregular, re-regular
- **Desregulação**: reduzir ou eliminar regras.
- **Re-regulação**: **refazer** regras, muitas vezes com novas instituições. As privatizações dos anos 1990 no Brasil **não** significaram ausência de Estado: ele deixou de prestar e passou a regular.
- **Autorregulação**: o próprio setor cria normas. **Regulada**, quando há supervisão pública.
Os **instrumentos** vão da informação obrigatória à proibição: rotulagem, padrões, licenças, tributos, incentivos, controle de preço, sanção.
# Questões comentadas
? E|O perigo moral decorre da informação desigual existente antes da celebração do contrato.|Isso é seleção adversa. Perigo moral é comportamento posterior.
? C|Bem comum é rival e não excludente, o que favorece sua exploração excessiva.|É a tragédia dos comuns.
? E|A existência de falha de mercado é condição suficiente para justificar a intervenção regulatória.|É preciso considerar as falhas de governo, os custos e os benefícios.
? C|Para a teoria da captura, a regulação tende a favorecer grupos organizados do setor regulado.|Stigler.
? E|A privatização de serviços nos anos 1990 correspondeu à desregulação integral dos setores.|Houve re-regulação, com criação de agências.`,
reg2:String.raw`# A Lei das Agências
A **Lei 13.848/2019** dá regras comuns de gestão, organização, processo decisório e controle social. A **Lei 9.986/2000**, alterada por ela, trata de **recursos humanos** e **dirigentes**. Desde 2026, a lista inclui a **ANPD** (art. 2º, XII).
**Natureza especial** (art. 3º):
- ausência de **tutela** e de **subordinação** hierárquica;
- autonomia **funcional, decisória, administrativa e financeira**;
- investidura **a termo** e **estabilidade** durante o mandato.
A autonomia administrativa inclui pedir **diretamente** ao ministério competente a autorização de concursos e celebrar contratos de custeio, independentemente do valor.
Deveres gerais: **adequação** entre meios e fins; indicar os **pressupostos** de fato e de direito das decisões, inclusive de **não** editar norma; gestão de riscos, controle interno e **programa de integridade**.
# Como nasce uma norma
- **Análise de Impacto Regulatório** (art. 6º): prévia, para atos de **interesse geral**. Se não for feita, exige-se ao menos **nota técnica**. O colegiado se manifesta sobre o relatório.
- **Consulta pública** (art. 9º): contribuições **escritas**, em regra por **45 dias** no mínimo, salvo urgência e relevância, com motivação. Relatório e estudos ficam disponíveis desde o início.
- Contribuições publicadas em até **10 dias úteis** após o fim do prazo. **Posicionamento** da agência em até **30 dias úteis** após a reunião de deliberação final.
- **Audiência pública** (art. 10): manifestação **oral**, em sessão. É facultativa e depende de decisão **colegiada**.
- **Decisão colegiada**, por **maioria absoluta** dos membros (art. 7º).
! Consulta é por escrito; audiência é oral. Consulta é a regra para norma de interesse geral; audiência é **possível** quando a matéria for relevante.
**Reuniões deliberativas**: públicas e **gravadas**. Pauta com **3 dias úteis**. Gravação disponível em até 15 dias úteis; ata, em até 5 dias úteis após a aprovação. Exceções: matéria sigilosa ou de natureza administrativa. É possível **delegar** decisão internamente, assegurado o **reexame** pelo colegiado.
# Planejamento e prestação de contas
- **Plano estratégico**: **quadrienal**, compatível com o PPA.
- **Plano de gestão anual**: metas, indicadores e recursos.
- **Agenda regulatória**: temas prioritários, integrada ao plano de gestão.
- **Relatório anual** de atividades, enviado ao ministério, ao Congresso e ao TCU.
**Controle externo**: Congresso, com auxílio do **TCU**. Controle social: consultas, audiências, ouvidoria.
**Ouvidor**: mandato de **3 anos**, **sem** recondução, sem subordinação hierárquica. Zela pela qualidade, acompanha denúncias e elabora relatório anual. Tem acesso a todos os processos.
# Dirigentes: Lei 9.986
**Colegiado** de até **cinco** membros. Indicação do Presidente da República, **aprovação do Senado**.
**Requisitos**: brasileiro, reputação ilibada, **notório conhecimento** no campo, **experiência** profissional nos termos da lei e formação acadêmica compatível.
**Não pode ser indicado**, entre outros:
- ministro, secretário estadual ou municipal, dirigente **partidário** ou parlamentar, ainda que licenciados;
- quem atuou nos últimos **36 meses** em estrutura decisória de partido ou em **campanha**;
- quem exerça cargo em organização **sindical**;
- quem tenha participação em **empresa do setor**;
- pessoa em situação de conflito de interesse ou enquadrada em inelegibilidade.
A vedação alcança **parentes** consanguíneos ou afins até o **terceiro grau** nas hipóteses que a lei indica.
**Mandato**: **5 anos**, **vedada a recondução**, não coincidentes. **Vaga** no curso: o sucessor completa o tempo. Na vacância, há **lista de substituição**.
**Perda do mandato**: só por **renúncia**, **condenação judicial transitada em julgado** ou em **processo disciplinar**, ou por infringir as **vedações** do cargo. Não há exoneração livre.
**Quarentena**: **6 meses** após deixar o cargo, sem atuar no setor regulado, com remuneração compensatória. Violar a regra pode configurar advocacia administrativa.
**Vedações no exercício**: receber honorários ou vantagens, exercer outra atividade, salvo magistério com horário compatível, participar de sociedade do setor, opinar publicamente sobre processo pendente, atividade político-partidária e sindical.
> Um ex-diretor deixa a agência em janeiro e, em março, aceita cargo em empresa regulada. Violou a quarentena de seis meses. A remuneração paga no período existe justamente para impedir isso.
# Articulação entre órgãos
A lei trata da relação com órgãos de defesa da **concorrência**, do **consumidor** e do **ambiente**, e entre agências, inclusive com **atos normativos conjuntos**. Prevê comitês e acordos. O objetivo é coerência: um mesmo serviço pode interessar à ANPD, à Anatel e ao Cade.
~ Autonomia é ausência de controle? Não. A agência não recebe ordens do ministério quanto ao mérito técnico, mas presta contas ao Congresso, ao TCU, ao Judiciário e à sociedade. O controle do TCU sobre decisões finalísticas é debatido: a posição prudente admite exame de legalidade, com deferência técnica.
# Questões comentadas
? E|O dirigente de agência pode ser exonerado pelo Presidente da República, por conveniência, desde que ouvido o Senado.|Só perde o mandato nas hipóteses legais.
? C|Na falta de análise de impacto regulatório, deve ser disponibilizada ao menos nota técnica que fundamente a proposta.|Lei 13.848, art. 6º, § 5º.
? E|A audiência pública consiste no recebimento de contribuições escritas durante no mínimo 45 dias.|Essa é a consulta pública.
? C|O ouvidor exerce mandato de três anos, vedada a recondução.|Sem subordinação hierárquica.
? E|Admite-se uma recondução dos dirigentes ao fim do mandato de cinco anos.|É vedada, ressalvadas regras de transição e de complementação de mandato.`,
reg4:String.raw`# Como as agências surgiram
O Brasil já tinha entidades com função reguladora antes dos anos 1990, como o Banco Central e a CVM. O modelo de **agência**, com mandato e autonomia reforçada, veio com a **desestatização**.
- **1996 e 1997**: **Aneel**, **Anatel** e **ANP**.
- **1999 a 2001**: **Anvisa**, **ANS**, **ANA**, **ANTT**, **Antaq** e **Ancine**.
- **2005**: **Anac**.
- **2017**: **ANM**, no lugar do DNPM.
- **2019**: Lei das Agências.
- **2026**: **ANPD**.
A Constituição menciona órgão regulador para **telecomunicações** (art. 21, XI) e **petróleo** (art. 177, § 2º, III). As demais nasceram só da lei.
A inspiração é **norte-americana**, com adaptação. Aqui são **autarquias em regime especial**. O nome “agência” não cria nova espécie de pessoa jurídica.
! **Agência reguladora** não é **agência executiva**. Esta é uma **qualificação** dada, por decreto, a autarquia ou fundação que tenha plano de reestruturação e **contrato de gestão** com o ministério.
# Funções
Uma agência costuma reunir atividade **normativa**, **fiscalizatória**, **sancionadora** e de **solução de conflitos**. Isso não a torna Legislativo nem Judiciário. Suas decisões se submetem a controle judicial.
**Poder normativo** (STF, ADI 4.874): função própria, distinta do poder regulamentar do Presidente e do regulamento autônomo. Decorre da **lei**, com parâmetros. Não cria crime nem obrigação sem base legal.
~ Alguns falam em **deslegalização**: a lei entrega a matéria técnica à agência. Outros criticam a expressão, porque a lei continua acima. Para a prova, a resposta segura é: há poder normativo **técnico**, **nos limites da lei**.
# Estratégias regulatórias
- **Comando e controle**: regra e sanção. Clara, mas rígida e cara de fiscalizar.
- **Incentivo**: tributo, subsídio, selo, prêmio por desempenho.
- **Por informação**: transparência obrigatória, rótulo.
- **Baseada em princípios**: fixa fins; o regulado escolhe os meios. A LGPD tem muito disso.
- **Baseada em risco**: concentra esforço onde a probabilidade e o impacto são maiores.
- **Responsiva**: escala conforme a conduta do regulado.
- **Autorregulação regulada**: o setor cria, o Estado supervisiona.
- **Experimental**: sandbox, ambiente de teste com prazo, participantes e regras temporárias.
- **Comportamental**: usa a forma como as pessoas decidem. O **empurrão** (nudge) muda o padrão sem proibir opções.
# Governança regulatória
É o conjunto de regras e práticas que orientam **como** se regula. Pilares: clareza de papéis, autonomia, **transparência**, **participação**, uso de **evidência**, coerência entre órgãos, prestação de contas e avaliação do **estoque** de normas.
# Agenda regulatória
Instrumento de **planejamento** que lista temas prioritários para certo período.
- **Construir**: levantar problemas, ouvir a sociedade, priorizar por critérios.
- **Publicar**: temas, justificativa, cronograma.
- **Monitorar**: relatórios de execução.
- **Revisar**: incluir, excluir ou adiar, com motivação, quando mudar o contexto.
Dá **previsibilidade**. Estar na agenda não obriga a editar norma: a análise pode concluir que a melhor opção é não regular.
Não confunda com o **plano estratégico** (objetivos quadrienais) nem com a **análise de impacto** (estudo de um problema).
# Transformação digital na regulação
**Usos**: cruzar bases para achar indícios; **priorizar** fiscalização por risco; ler grande volume de denúncias; monitorar em tempo real; atender o público.
**Riscos**:
- **viés** e discriminação;
- **opacidade**, que prejudica a motivação do ato;
- **dado ruim**, decisão ruim;
- **dependência de fornecedor** e perda de capacidade própria;
- exclusão de quem não tem acesso digital;
- vazamento;
- **automatismo**: o servidor assina o que a máquina sugere.
**Cuidados**: base legal; relatório de impacto; **supervisão humana** real; rastreabilidade; testes periódicos; canal de contestação.
> Uma agência usa sistema que atribui nota de risco a empresas. Uma delas é multada e pergunta por quê. “O sistema indicou” não é motivação. A nota pode orientar **onde** fiscalizar. A sanção precisa de fatos apurados e fundamento jurídico.
# Questões comentadas
? E|Agência executiva é a autarquia dotada de mandato fixo para seus dirigentes e autonomia decisória reforçada.|Essa é a reguladora. Executiva é qualificação ligada a contrato de gestão.
? C|A inclusão de tema na agenda regulatória não obriga a agência a editar ato normativo.|A análise pode recomendar alternativa não normativa ou a manutenção do quadro.
? E|O poder normativo das agências decorre diretamente da Constituição e dispensa parâmetros legais.|Decorre da lei e se limita a ela.
? C|O ambiente regulatório experimental caracteriza-se por prazo, regras temporárias e supervisão do regulador.|É o sandbox.
? E|A indicação de infração por sistema automatizado supre a motivação do ato sancionador.|O ato exige fatos e fundamentos jurídicos.`,
reg3:String.raw`# LINDB: decidir com os pés no chão
A **Lei 13.655/2018** incluiu na LINDB os arts. 20 a 30, para dar segurança jurídica às decisões **administrativas, controladoras e judiciais**.
- **Art. 20**: não decidir com base em **valores jurídicos abstratos** sem considerar as **consequências práticas**. A motivação mostra a **necessidade e adequação**, inclusive diante de alternativas.
- **Art. 21**: ao **invalidar** ato, contrato ou norma, indicar de modo expresso as **consequências** e, se for o caso, condições para regularização proporcional.
- **Art. 22**: interpretar considerando os **obstáculos e dificuldades reais do gestor**. Na sanção, pesam natureza, gravidade, danos, circunstâncias e antecedentes.
- **Art. 23**: **interpretação nova** que imponha dever ou condicionamento prevê **regime de transição**, quando **indispensável**.
- **Art. 24**: a revisão de ato já completado leva em conta as **orientações gerais da época**. Mudança posterior não invalida situações **plenamente constituídas**.
- **Art. 26**: **compromisso** com interessados para eliminar irregularidade, incerteza ou conflito, após **oitiva do órgão jurídico** e, se for o caso, **consulta pública**, com razões de relevante interesse geral. Só vale após **publicação oficial**.
- **Art. 27**: **compensação** por benefícios indevidos ou prejuízos anormais do processo.
- **Art. 28**: o agente responde **pessoalmente** por decisões ou opiniões técnicas em caso de **dolo ou erro grosseiro**.
- **Art. 29**: edição de atos normativos **pode** ser precedida de consulta pública.
- **Art. 30**: aumentar a segurança jurídica com **regulamentos, súmulas administrativas e respostas a consultas**, que **vinculam** o órgão até revisão.
! O art. 25 foi **vetado**. E o art. 20 não proíbe usar princípios. Proíbe usá-los **sem** olhar as consequências.
> Um tribunal de contas anula contrato de hospital em funcionamento e manda parar tudo no dia seguinte. Faltou o art. 21: quais os efeitos para os pacientes? Haveria regularização possível?
# Lei da Liberdade Econômica
A **Lei 13.874/2019** traz a Declaração de Direitos de Liberdade Econômica. **Princípios** (art. 2º):
- **liberdade** como garantia no exercício de atividades econômicas;
- **boa-fé** do particular perante o Poder Público;
- **intervenção subsidiária e excepcional** do Estado;
- **vulnerabilidade** do particular perante o Estado, afastada por má-fé, hipersuficiência ou reincidência.
**Direitos** (art. 3º), entre outros: exercer atividade de **baixo risco** sem ato público de liberação; definir preço, em mercado não regulado; **tratamento isonômico**; presunção de **boa-fé**; desenvolver produtos se as normas estiverem **desatualizadas**; **aprovação tácita** ao fim do prazo, com exceções; arquivar documentos em meio digital.
**Abuso do poder regulatório** (art. 4º): criar **reserva de mercado**, exigir especificação técnica desnecessária, impedir inovação, aumentar custos sem demonstrar benefício, exigir registro sem lei.
**Análise de impacto** (art. 5º): propostas de atos de interesse geral, no âmbito **federal**.
~ A lei não elimina a regulação. Ela desloca o ônus: quem restringe deve justificar. A proteção de dados e do consumidor continua a limitar a livre iniciativa, que também é fundamento da LGPD.
# Avaliar antes: AIR
O **Decreto 10.411/2020** detalha a **Análise de Impacto Regulatório**. Roteiro:
- definir o **problema** e suas causas;
- identificar afetados e base legal;
- fixar **objetivos**;
- descrever **alternativas**, inclusive **não agir** e soluções **não normativas**;
- comparar **impactos** e custos;
- considerar experiência internacional e participação;
- recomendar e prever **implementação e monitoramento**.
**Métodos**: análise multicritério, custo-benefício, **custo-efetividade**, custo, risco, risco-risco.
- **Custo-benefício** põe tudo em dinheiro.
- **Custo-efetividade** compara o custo por unidade de resultado.
**Não se aplica**, por exemplo, a normas internas e de organização. **Pode ser dispensada**, com motivação, em **urgência**, **baixo impacto**, quando a norma superior não deixa alternativa, para atualizar ou revogar norma obsoleta.
# Avaliar depois: ARR
A **Avaliação de Resultado Regulatório** verifica se a norma **alcançou os objetivos** e quais foram os efeitos. Norma dispensada de AIR por **urgência** passa por ARR em até **três anos**. O órgão mantém **agenda de ARR**.
Desenhos úteis: antes e depois, grupo de comparação, série temporal, estudo de caso. Cuidado: **correlação** não é causalidade.
# Regulação responsiva
Teoria de **Ayres e Braithwaite**. O regulador **responde** ao comportamento do regulado, em uma **pirâmide**:
- base larga: **persuasão**, orientação;
- meio: advertência, multa;
- topo estreito: suspensão, proibição.
Começa-se pela base e se sobe se não houver cooperação. A **ameaça crível** do topo sustenta a cooperação na base. Havendo correção, desce-se.
Críticas: exige informação e capacidade; pode ser lenta diante de dano grave. Por isso, a regra admite **ir direto** a medida mais severa, como faz a Resolução CD/ANPD nº 1/2021.
# Questões comentadas
? E|A LINDB veda decisão administrativa fundada em princípios.|Exige que sejam consideradas as consequências práticas.
? C|Interpretação nova que imponha novo dever deve prever transição, quando indispensável ao cumprimento proporcional e equânime.|Art. 23.
? E|O agente público responde pessoalmente por qualquer erro em suas opiniões técnicas.|Só por dolo ou erro grosseiro.
? C|A análise de impacto regulatório deve considerar a alternativa de não editar norma.|É elemento do relatório.
? E|Na regulação responsiva, a sanção mais severa deve ser aplicada em primeiro lugar, para efeito pedagógico.|A atuação parte da persuasão e escala conforme a resposta.`,
eti:String.raw`# Ética e lei
**Moral** é o conjunto de valores de um grupo. **Ética** é a reflexão sobre eles e o critério de conduta. No serviço público, a legalidade é o **mínimo**. O Decreto 1.171/1994 diz que o servidor não decide só entre o legal e o ilegal, o justo e o injusto, mas **principalmente entre o honesto e o desonesto**.
Correntes que o edital sugere ao falar em “deveres, consequências e virtudes”:
- **Dever (Kant)**: a ação correta segue uma regra que se poderia querer para todos. A pessoa é fim, nunca só meio.
- **Consequência (utilitarismo)**: a ação correta produz o melhor resultado geral.
- **Virtude (Aristóteles)**: pergunta que pessoa devo ser. Prudência, coragem, justiça.
Um dilema real raramente se resolve com uma só lente.
> Um fiscal descobre falha leve em uma creche comunitária. Aplicar a sanção máxima fecha a creche. Ignorar põe crianças em risco. A solução ética usa os três olhares: cumpre o dever de agir, mede consequências e escolhe, com prudência, uma medida proporcional e motivada.
# Código de Ética: Decreto 1.171/1994
Vale para o **Executivo federal**, administração direta e indireta. Alcança todo aquele que presta serviço ao órgão, ainda que **temporário, excepcional ou sem retribuição**.
**Deveres**: rapidez, assiduidade, urbanidade, zelo; tratar bem o usuário, com respeito às limitações individuais; **resistir a pressões** de superiores e interessados; comunicar atos contrários ao interesse público; facilitar a fiscalização.
**Vedações**: usar cargo para favorecimento; ser **solidário** com erro ou infração por espírito de corpo; **retardar** direito alheio; deixar de usar avanços técnicos ao seu alcance; perseguir pessoas; **alterar** documentos; retirar processo sem autorização; usar informação privilegiada; embriaguez habitual; dar o concurso a instituição que atente contra a moral.
A vida **privada** pode somar ou reduzir o bom conceito funcional, segundo o Código. **Publicidade** é requisito de eficácia e moralidade, salvo sigilo legal. Deixar pessoa à espera em **longas filas** é atitude contra a ética e grave dano moral.
**Comissão de Ética**: cada órgão tem a sua. Aplica **só a pena de censura**, em parecer assinado por **todos** os integrantes, com ciência do faltoso. Não demite nem suspende.
# Deveres na Lei 8.112
Zelo, lealdade, observância das normas, sigilo, assiduidade, urbanidade. **Cumprir ordens**, exceto as **manifestamente ilegais**. **Representar** contra ilegalidade, omissão ou abuso, por via hierárquica.
Descobriu irregularidade? Leva à autoridade **superior**. Se houver suspeita de envolvimento dela, a **outra** autoridade competente. O servidor não pode ser punido por essa comunicação (art. 126-A).
**Obediência tem limite.** Ordem **manifestamente** ilegal não se cumpre, e quem cumpre responde. Dúvida razoável: pedir por escrito, registrar a divergência, consultar o jurídico.
**Autonomia técnica** é dar parecer conforme a convicção fundamentada, sem ceder a pressão. Vem com responsabilidade: motivar, declarar incertezas, corrigir erros.
# Conflito de interesses: Lei 12.813/2013
É a situação gerada pelo **confronto entre interesse público e privado** que **possa** comprometer o interesse coletivo ou **influenciar, de maneira imprópria**, a função. **Independe** de lesão ao patrimônio e de recebimento de vantagem.
**Durante o cargo** (art. 5º):
- divulgar ou usar **informação privilegiada**;
- prestar serviço ou negociar com quem tenha **interesse em decisão** do agente ou de seu colegiado;
- exercer atividade **incompatível** com as atribuições;
- atuar como **procurador** ou intermediário de interesses privados perante a administração;
- praticar ato em benefício de empresa de que participe o próprio agente, cônjuge, companheiro ou parente até o **terceiro grau**;
- receber **presente** de quem tenha interesse em sua decisão, fora dos limites;
- prestar serviço, ainda que **eventual**, a empresa **controlada, fiscalizada ou regulada** pelo ente a que se vincula.
Essas hipóteses valem **mesmo em licença** ou afastamento.
**Depois do cargo** (art. 6º): a **qualquer tempo**, não usar informação privilegiada. Por **seis meses**, para os cargos alcançados, há restrições a trabalhar com quem se relacionou de forma relevante e na área de atuação, salvo autorização.
Na dúvida, **consulta** à Comissão de Ética Pública ou à CGU, conforme o cargo. A violação pode ser **improbidade** e levar à demissão, na forma da lei.
! Conflito **potencial** também importa. Não é preciso provar que o agente decidiu errado.
> Uma servidora da ANPD dá consultoria de fim de semana a uma empresa de aplicativos, em tema de marketing. Não há relação com processos dela. Mesmo assim, a empresa é regulada pela agência: conflito.
# Imparcialidade na prática
**Impedimento** é objetivo e deve ser comunicado. **Suspeição** é subjetiva, por amizade íntima ou inimizade notória. Diante de conflito: **identificar, declarar, abster-se, registrar**.
Informação e recursos públicos servem ao serviço. Consultar cadastro de vizinho por curiosidade é desvio, ainda que a senha permita. É também violação à LGPD.
# Questões comentadas
? E|A Comissão de Ética pode aplicar advertência ao servidor, nos casos leves.|Só aplica censura. Advertência é pena da Lei 8.112.
? E|A configuração do conflito de interesses exige prejuízo ao erário.|Independe de lesão e de vantagem.
? C|O servidor que suspeite do envolvimento de seu superior em irregularidade deve comunicá-la a outra autoridade competente.|Lei 8.112, art. 116, VI.
? C|A prestação eventual de serviço a empresa regulada pelo ente de vinculação do agente configura conflito de interesses.|Lei 12.813, art. 5º, VII.
? E|O Código de Ética não alcança quem presta serviço temporário e sem remuneração ao órgão.|Alcança, ainda que de modo temporário ou sem retribuição.`});
