// Sétimo lote: completa 30 questões nos temas de LGPD, ANPD, ECA Digital e decretos de 2026 com poucas provas reais.
// Cada item saiu do texto da norma citada no comentário. Acrescente sempre no fim de cada lista. Carregar depois de questoes-6.js.
{const L={
lgpd4:[
["Tribunal arbitral pode tratar, sem consentimento, dado de saúde indispensável ao exercício regular de direito no procedimento.","C","LGPD, art. 11, II, \"d\": exercício regular de direitos em contrato e em processo judicial, administrativo e arbitral."],
["A tutela da saúde autoriza uma academia de ginástica a tratar dados sensíveis de alunos, sem consentimento, para montar treinos.","E","Essa hipótese é exclusiva de procedimento feito por profissionais de saúde, serviços de saúde ou autoridade sanitária (LGPD, art. 11, II, \"f\")."],
["O órgão público que trata dado sensível sem consentimento, para executar política pública prevista em lei, deve dar publicidade a essa dispensa.","C","LGPD, art. 11, § 2º, combinado com o art. 23, I."],
["A LGPD proíbe, em qualquer caso, que controladores compartilhem entre si dados sensíveis para obter vantagem econômica.","E","A regra geral é que a ANPD pode vedar ou regulamentar (art. 11, § 3º). A vedação direta recai sobre dados de saúde e tem exceções (§ 4º)."],
["A portabilidade pedida pelo titular está entre as exceções à vedação de compartilhar dados de saúde com objetivo de vantagem econômica.","C","LGPD, art. 11, § 4º, I, no contexto de serviços de saúde e em benefício do titular."],
["A informação sobre o tratamento de dados de crianças deve usar recursos audiovisuais em todos os casos.","E","O uso de recursos audiovisuais é exigido quando adequado (LGPD, art. 14, § 6º)."],
["O controlador que coletou o telefone dos pais para contatá-los pode repassá-lo a parceiro, por se tratar de coleta que dispensa consentimento.","E","Em nenhum caso esses dados podem ser repassados a terceiro sem o consentimento do responsável (LGPD, art. 14, § 3º)."]],
lgpd5:[
["O controlador que não puder adotar de imediato a providência pedida pode responder indicando as razões de fato ou de direito que a impedem.","C","LGPD, art. 18, § 4º, II."],
["O requerimento do titular só pode ser apresentado por ele próprio, vedada a representação.","E","O pedido pode vir do titular ou de representante legalmente constituído (LGPD, art. 18, § 3º)."],
["Os dados pessoais devem ser armazenados em formato que favoreça o exercício do direito de acesso.","C","LGPD, art. 19, § 1º."],
["A ANPD não pode alterar, para setores específicos, os prazos de confirmação da existência e de acesso aos dados.","E","Pode dispor de forma diferenciada sobre esses prazos para setores específicos (LGPD, art. 19, § 4º)."],
["O pedido de revisão alcança a decisão automatizada destinada a definir o perfil de consumo do titular.","C","LGPD, art. 20, caput: perfil pessoal, profissional, de consumo e de crédito, ou aspectos da personalidade."],
["Conforme a LGPD, a revisão de decisão automatizada deve ser feita obrigatoriamente por pessoa natural.","E","O art. 20 garante a revisão, mas o texto em vigor não exige que ela seja feita por pessoa natural."],
["A declaração completa entregue em resposta ao pedido de acesso deve indicar a origem dos dados, os critérios utilizados e a finalidade do tratamento.","C","LGPD, art. 19, II, observados os segredos comercial e industrial."]],
lgpd6:[
["A LGPD dispensou os órgãos públicos de instituir as autoridades previstas na Lei de Acesso à Informação, pois o encarregado assume essa função.","E","A LGPD não dispensa a instituição dessas autoridades (art. 23, § 2º)."],
["Os contratos e convênios que respaldam a transferência de dados do Poder Público a entidades privadas devem ser comunicados à ANPD.","C","LGPD, art. 26, § 2º."],
["O uso compartilhado de dados pelo Poder Público está dispensado de observar os princípios do art. 6º da LGPD quando houver atribuição legal.","E","O art. 26 exige finalidade específica, atribuição legal e respeito aos princípios do art. 6º."]],
lgpd7:[
["Importador é o agente de tratamento localizado em país estrangeiro, ou organismo internacional, que recebe dados transferidos pelo exportador.","C","Resolução CD/ANPD nº 19/2024, regulamento, art. 3º, II."],
["Somente agente localizado no Brasil pode ser exportador em transferência internacional de dados.","E","O exportador pode estar no território nacional ou em país estrangeiro (regulamento da Resolução 19/2024, art. 3º, I)."],
["Cabe ao controlador verificar se a operação caracteriza transferência internacional, se está sujeita à lei brasileira e se tem hipótese legal e mecanismo válidos.","C","Regulamento da Resolução CD/ANPD nº 19/2024, art. 4º. O operador presta auxílio (§ 1º)."],
["A LGPD aplica-se a dados que apenas transitam pelo Brasil, ainda que não haja comunicação nem uso compartilhado com agente situado no país.","E","O mero trânsito, sem comunicação ou uso compartilhado com agente no Brasil, fica fora da LGPD (regulamento da Resolução 19/2024, art. 8º, § 1º, I)."],
["A ANPD pode designar organismos de certificação, que permanecem sob sua fiscalização.","C","LGPD, art. 35, § 3º."],
["Os atos praticados por organismo de certificação designado pela ANPD são definitivos e não podem ser anulados por ela.","E","A ANPD pode revê-los e, se estiverem em desacordo com a lei, submetê-los a revisão ou anulá-los (LGPD, art. 35, § 4º)."],
["A aplicação da lei brasileira à transferência internacional depende de o agente de tratamento ter sede no Brasil.","E","Independe do meio usado, do país de sede dos agentes e do país onde estejam os dados (regulamento da Resolução 19/2024, art. 7º, parágrafo único)."],
["A transferência que resulte de compromisso assumido em acordo de cooperação internacional é permitida pela LGPD.","C","LGPD, art. 33, VI."]],
lgpd9:[
["A obrigação de garantir a segurança da informação alcança qualquer pessoa que intervenha em uma das fases do tratamento.","C","LGPD, art. 47: agentes de tratamento ou qualquer outra pessoa que intervenha, mesmo após o término."],
["O programa de governança em privacidade pode abranger apenas os dados coletados diretamente do titular pelo controlador.","E","Deve ser aplicável a todo o conjunto de dados sob seu controle, qualquer que tenha sido o modo de coleta (LGPD, art. 50, § 2º, I, \"b\")."],
["Controladores e operadores podem formular regras de boas práticas individualmente ou por meio de associações.","C","LGPD, art. 50, caput."],
["As regras de boas práticas dependem de aprovação prévia da ANPD para que possam ser publicadas.","E","Devem ser publicadas e atualizadas periodicamente e podem ser reconhecidas e divulgadas pela ANPD (LGPD, art. 50, § 3º). A lei não exige aprovação prévia."]],
anpd:[
["Havendo vacância no curso do mandato de diretor da ANPD, o sucessor completa o prazo remanescente.","C","LGPD, art. 55-D, § 5º."],
["Os regulamentos editados pela ANPD devem ser precedidos de consulta e audiência públicas e de análise de impacto regulatório.","C","LGPD, art. 55-J, § 2º."],
["Ao impor limites ao tratamento feito por agente privado, a ANPD deve adotar a máxima intervenção, em razão da natureza fundamental do direito protegido.","E","A lei exige a mínima intervenção, assegurados os fundamentos, os princípios e os direitos dos titulares (LGPD, art. 55-J, § 1º)."]],
eca1:[
["O acesso à informação e a liberdade de participação na sociedade integram o conceito legal de melhor interesse no ECA Digital.","C","Lei 15.211/2025, art. 5º, § 2º."],
["A proteção contra a exploração comercial é fundamento do uso de tecnologia por crianças e adolescentes.","C","Lei 15.211/2025, art. 4º, VI."],
["O fornecedor pode deixar de informar a faixa etária indicada para o serviço no momento do acesso, se ela constar dos termos de uso.","E","Deve informar extensivamente a todos os usuários a faixa etária no momento do acesso (Lei 15.211/2025, art. 8º, V)."],
["Autodiagnóstico e automedicação estão entre os comportamentos cuja indução o fornecedor deve prevenir.","C","Lei 15.211/2025, art. 6º, III."],
["As recomendações da autoridade administrativa devem impor o mesmo conjunto de práticas a todos os produtos, sem considerar funcionalidades ou nível de risco.","E","Devem considerar as assimetrias regulatórias, as funcionalidades, o nível de risco e a evolução tecnológica (Lei 15.211/2025, art. 5º, § 3º)."],
["As informações sobre riscos e medidas de segurança só precisam ser fornecidas a quem já adquiriu o produto.","E","O acesso a elas independe da aquisição do produto (Lei 15.211/2025, art. 16, caput)."]],
eca2:[
["As ferramentas de supervisão parental devem permitir identificar os perfis de adultos com os quais a criança se comunica.","C","Lei 15.211/2025, art. 18, III."],
["O mecanismo de supervisão parental só pode ser oferecido ao público depois de aprovado pela autoridade administrativa.","E","A submissão à autoridade é facultativa e não é pré-requisito para uso ou oferta (Lei 15.211/2025, art. 17, § 3º)."],
["Por padrão, as ferramentas de supervisão parental devem restringir o compartilhamento da geolocalização e avisar sobre seu rastreamento.","C","Lei 15.211/2025, art. 17, § 4º, VI."]],
eca3:[
["A análise emocional de crianças é vedada quando usada para direcionar publicidade comercial.","C","Lei 15.211/2025, art. 22."],
["A rede social imprópria para crianças cumpre a lei se apenas informar, nos termos de uso, que o serviço não lhes é adequado.","E","Deve informar de forma clara e destacada, restringir conteúdo feito para atrair esse público e aprimorar a verificação de idade (Lei 15.211/2025, art. 24, § 1º)."],
["Os dados coletados pela rede social para confirmar a identificação de conta suspeita só podem ser usados para verificar a idade.","C","Lei 15.211/2025, art. 24, § 3º."],
["Os jogos com troca de mensagens entre usuários estão dispensados de moderar conteúdo se a comunicação for assíncrona.","E","As salvaguardas valem para a interação síncrona ou assíncrona (Lei 15.211/2025, art. 21, caput)."]],
eca4:[
["A quantidade de denúncias recebidas deve constar do relatório semestral dos provedores obrigados a publicá-lo.","C","Lei 15.211/2025, art. 31, II."],
["Instituições jornalísticas não podem pedir acesso a dados dos provedores para pesquisa, reservado às instituições acadêmicas.","E","O acesso alcança instituições acadêmicas, científicas, tecnológicas, de inovação ou jornalísticas (Lei 15.211/2025, art. 31, parágrafo único)."],
["Na falta de faturamento, a multa por usuário cadastrado pode ultrapassar R$ 50 milhões por infração, conforme o número de contas.","E","O total é limitado a R$ 50 milhões por infração (Lei 15.211/2025, art. 35, II)."],
["A suspensão não cumprida pelo próprio infrator pode ser efetivada por ordem de bloqueio dirigida às prestadoras de conexão à internet.","C","Lei 15.211/2025, art. 35, § 6º, que também menciona pontos de troca de tráfego e serviços de nomes de domínio."],
["A apuração das infrações ao ECA Digital segue as disposições sobre infrações administrativas do Estatuto da Criança e do Adolescente.","C","Lei 15.211/2025, art. 35, § 3º, que remete à Lei 8.069/1990."],
["A capacidade econômica do infrator é critério para definir o prazo da advertência.","E","A lei a prevê para a sanção de multa (Lei 15.211/2025, art. 35, § 1º, III)."]],
mci2:[
["O dever de guardar a porta lógica de origem depende de requisição prévia da autoridade competente.","E","Independe de prévia requisição e recai sobre cada provedor (Decreto 8.771/2016, art. 15-A, § 1º)."],
["A publicidade não identificável com clareza pelo usuário como tal é considerada enganosa para fins de remoção após notificação.","C","Decreto 8.771/2016, art. 16-N, § 2º, incluído em 2026."],
["Se a publicidade fraudulenta se relacionar a políticas públicas, a notificação pode ser feita pela Advocacia-Geral da União.","C","Decreto 8.771/2016, art. 16-N, § 1º, incluído em 2026."]],
mci3:[
["Nos casos de violência contra a mulher em ambiente digital que não envolvam conteúdo íntimo nem manifestamente ilegal, o prazo transitório é de 24 horas.","C","Decreto 12.976/2026, art. 12, II, até que haja regulamentação."],
["Recebida a contestação, o provedor tem até 48 horas para restaurar ou remover o conteúdo e comunicar a decisão.","E","O prazo é de até 24 horas (Decreto 12.976/2026, art. 12, parágrafo único)."],
["A discriminação por múltiplos critérios é reconhecida como fator de agravamento da violência contra a mulher.","C","Decreto 12.976/2026, art. 2º, V."],
["O dano patrimonial está fora do conceito de violência contra mulheres em ambiente digital.","E","O conceito inclui expressamente o dano patrimonial (Decreto 12.976/2026, art. 3º, II)."],
["A notificação sem identificação do notificante é válida, se descrever bem o conteúdo ilícito.","E","A identificação do notificante é exigida sob pena de nulidade (Decreto 12.976/2026, art. 5º, § 4º, III)."],
["As salvaguardas exigidas dos provedores de inteligência artificial são implementadas de forma escalonada e proporcional ao volume de acessos e ao risco.","C","Decreto 12.976/2026, art. 10, parágrafo único."],
["A vítima deve poder acompanhar o andamento de sua denúncia de conteúdo íntimo no espaço oferecido pelo provedor.","C","Decreto 12.976/2026, art. 7º, § 5º: confirmação de recebimento e possibilidade de acompanhamento."],
["Um único conteúdo ilícito mantido no ar caracteriza, por si só, falha sistêmica do provedor.","E","A existência isolada não a caracteriza (Decreto 12.976/2026, art. 4º, § 2º)."]]
};for(const t in L)for(const q of L[t])Q[t].push(q)}
