// Lei seca dirigida. Linha: [artigo, assunto, ponto-chave com [[lacunas]], troca provável, selo]
// Selos: D = aparece em levantamento de questões; A = aposta para esta prova. O texto é paráfrase: a leitura oficial está no link.
const PL="https://www.planalto.gov.br/ccivil_03/";
const TEC=["TEC Concursos, só Cebraspe","https://www.tecconcursos.com.br/blog/noticias/concurso-tce-mg-priorizacao-de-assuntos/"],TEA=["TEC Concursos, Anatel","https://www.tecconcursos.com.br/blog/noticias/concurso-anatel-priorizacao-de-assuntos/"];
const LEIS=[
{id:"lgpd",t:"LGPD",n:"Lei 13.709/2018",m:"pd",g:"lgpd1 lgpd2 lgpd3 lgpd4 lgpd5 lgpd6 lgpd7 lgpd8 lgpd9 lgpd10 anpd",u:PL+"_ato2015-2018/2018/lei/l13709compilado.htm",
f:["209 questões do Cebraspe",TEC,[["Arts. 1º a 6º",101],["Arts. 7º a 16",56],["Arts. 23 a 32",11],["Arts. 37 a 45",11],["Arts. 55-A a 58-B",10],["Arts. 17 a 22",7],["Arts. 46 a 51",7],["Arts. 52 a 54",5],["Arts. 33 a 36",1]]],
d:"Três em cada quatro questões saíram dos arts. 1º a 16. Como esta prova é da própria ANPD, sanções, incidentes e transferência devem pesar mais que na média.",
a:[["1º","Objeto","Protege liberdade, privacidade e livre desenvolvimento da personalidade da pessoa [[natural]], [[inclusive]] nos meios digitais.","“pessoa natural ou jurídica” como protegida",""],
["2º","Fundamentos","Sete fundamentos, entre eles [[autodeterminação informativa]], livre iniciativa e inovação.","fundamento apresentado como princípio do art. 6º",""],
["3º","Alcance territorial","Basta [[um]] critério: operação no Brasil, oferta a pessoas no Brasil ou [[coleta]] no Brasil.","exigir sede no Brasil ou critérios cumulativos","D"],
["4º","Exclusões","Fora da lei: uso particular [[não econômico]], jornalístico, artístico, segurança pública e investigação penal. No uso acadêmico, valem os arts. [[7º e 11]].","excluir por completo o uso acadêmico","D"],
["5º","Conceitos","Sensível inclui saúde, vida sexual, genética, [[biometria]], raça, religião, política e [[sindicato]]. Agentes de tratamento: [[controlador e operador]].","incluir dado financeiro como sensível ou o encarregado como agente","D"],
["6º","Princípios","Finalidade é propósito [[específico]]; adequação é [[compatibilidade]]; necessidade é o [[mínimo]].","trocar a definição entre os três","D"],
["7º","Bases legais","São [[dez]] hipóteses, sem hierarquia. Inclui legítimo interesse e [[proteção do crédito]].","consentimento como regra obrigatória","D"],
["8º","Consentimento","O ônus da prova é do [[controlador]]. Autorização [[genérica]] é nula. A revogação é gratuita e facilitada.","ônus da prova do titular","D"],
["9º","Informação ao titular","Acesso facilitado a finalidade, forma, duração, controlador e [[uso compartilhado]].","informar só quando houver consentimento",""],
["10","Legítimo interesse","Só dados [[estritamente necessários]], com transparência; a ANPD pode pedir [[relatório de impacto]].","aplicar a dado sensível",""],
["11","Dados sensíveis","Consentimento [[específico e destacado]] ou hipóteses próprias. Não há legítimo interesse nem [[crédito]].","repetir a lista do art. 7º","D"],
["12","Anonimização","Dado anonimizado só é pessoal se o processo for [[revertido]] com meios próprios ou [[esforços razoáveis]].","dizer que nunca volta a ser pessoal",""],
["13","Pesquisa em saúde pública","Tratamento [[dentro do órgão]] e só para pesquisa; é vedado transferir a [[terceiro]].","permitir repasse a terceiro",""],
["14","Crianças e adolescentes","[[Melhor interesse]]. Consentimento de [[ao menos um]] dos pais para criança.","exigir os dois pais ou estender o parágrafo a adolescentes","A"],
["15","Término","Finalidade alcançada, fim do período, comunicação do titular ou determinação da [[ANPD]].","exigir sempre pedido do titular",""],
["16","Conservação","Obrigação legal, pesquisa, transferência a terceiro e uso exclusivo do controlador com dados [[anonimizados]].","dispensar a anonimização no uso exclusivo",""],
["17","Titularidade","Toda pessoa [[natural]] tem a titularidade de seus dados.","incluir pessoa jurídica",""],
["18","Direitos","Confirmação, acesso, correção, portabilidade, eliminação e revogação, [[sem custos]] ao titular.","cobrar taxa ou vedar petição ao órgão do consumidor","D"],
["19","Prazos","Formato simplificado: [[imediato]]. Declaração completa: [[15 dias]].","trocar os prazos","A"],
["20","Decisão automatizada","Direito a [[revisão]] de decisão tomada [[unicamente]] por tratamento automatizado.","exigir revisão por pessoa natural","D"],
["21 e 22","Exercício de direitos","Dados do exercício regular de direitos não podem [[prejudicar]] o titular. A defesa pode ser individual ou [[coletiva]].","limitar à via individual",""],
["23","Poder Público","Finalidade e interesse públicos, com informação clara e indicação de [[encarregado]].","dispensar encarregado no setor público",""],
["24","Estatais","Em concorrência: regime [[privado]]. Executando política pública: regime dos [[órgãos públicos]].","regime único para toda estatal","A"],
["25","Formato","Dados em formato [[interoperável]] e estruturado para uso compartilhado.","formato fechado por segurança",""],
["26","Repasse a particular","Em regra [[vedado]], com exceções como execução descentralizada e prevenção de [[fraude]].","tratar a vedação como absoluta","A"],
["27 a 30","Compartilhamento","Comunicação a particular é [[informada à ANPD]] e depende de consentimento, salvo exceções.","dispensar informação à ANPD",""],
["31 e 32","Atuação da ANPD sobre órgãos","Pode enviar informe com [[medidas cabíveis]] e solicitar [[relatórios de impacto]].","negar atuação sobre órgão público",""],
["33","Transferência internacional","País adequado, garantias do controlador, autorização da ANPD ou consentimento [[específico e em destaque]].","aceitar consentimento genérico","A"],
["34 a 36","Avaliação e cláusulas","A [[ANPD]] avalia o nível de proteção e verifica as [[cláusulas]].","atribuir a avaliação ao controlador",""],
["37","Registro","Controlador [[e operador]] mantêm registro das operações, sobretudo no [[legítimo interesse]].","só o controlador","A"],
["38","Relatório de impacto","A ANPD pode determinar que o [[controlador]] o elabore.","atribuir ao encarregado",""],
["39","Operador","Trata conforme as [[instruções do controlador]].","dar ao operador a decisão",""],
["41","Encarregado","Identidade e contato divulgados [[publicamente]]. Recebe reclamações e orienta.","manter a identidade em sigilo",""],
["42","Responsabilidade","Operador responde [[solidariamente]] se descumprir a lei ou as instruções. O juiz pode [[inverter]] o ônus da prova.","responsabilidade só subsidiária","A"],
["43","Excludentes","Não tratou, não violou ou culpa [[exclusiva]] do titular ou de terceiro.","culpa concorrente como excludente","A"],
["44 e 45","Irregularidade e consumo","Avalia modo, resultado, riscos e técnicas da [[época]]. Relação de consumo segue o [[CDC]].","usar técnicas atuais como parâmetro",""],
["46","Segurança","Medidas técnicas e administrativas desde a [[concepção]] até a execução.","só após o incidente",""],
["47 e 49","Dever contínuo","A segurança obriga quem intervém [[mesmo após o término]].","encerrar o dever com o tratamento",""],
["48","Incidente","O [[controlador]] comunica à ANPD e ao titular o incidente com risco ou dano [[relevante]].","qualquer incidente, ou dever do operador","A"],
["50 e 51","Boas práticas","Agentes [[podem]] criar regras; programa de governança proporcional à escala.","tornar o código obrigatório",""],
["52","Sanções","Multa de até [[2%]] do faturamento no Brasil, limitada a [[R$ 50 milhões]] por infração. Órgão público não recebe [[multa]].","4%, teto global, ou multar órgão público","D"],
["53","Cálculo da multa","Metodologia em regulamento próprio, com [[consulta pública]].","dispensar consulta",""],
["54","Multa diária","Considera a [[gravidade]] da falta e a extensão do dano, com fundamentação.","valor fixo em lei",""],
["55-A","Natureza da ANPD","Autarquia de natureza [[especial]], transformada em agência.","órgão da Presidência","A"],
["55-D","Conselho Diretor","[[Cinco]] diretores, com aprovação do [[Senado]].","aprovação pela Câmara",""],
["55-J","Competências","Fiscalizar, sancionar, regulamentar, orientar e ouvir a sociedade.","aprovar leis ou julgar crimes",""],
["55-K","Prevalência","As sanções da LGPD cabem [[exclusivamente]] à ANPD.","Procon aplica sanção da LGPD",""],
["58-A e 58-B","Conselho Nacional","[[23]] representantes; órgão [[consultivo]].","poder de decidir recursos",""]]},
{id:"res",t:"Resoluções da ANPD",n:"Resoluções 1, 2, 4, 15, 18, 19 e 36; Enunciado 1",m:"pd",g:"lgpd7 lgpd8 lgpd9 lgpd10 anpd",u:"https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd",
d:"Não há histórico de questões por artigo. Como o edital cita cada norma pelo número, todas são apostas fortes.",
a:[["Res. 18/2024","Encarregado","Pessoa natural [[ou jurídica]], indicada por ato [[formal]]. Para o operador, a indicação é [[facultativa]].","exigir certificação ou vínculo de emprego","A"],
["Res. 2/2022","Pequeno porte","Prazos em [[dobro]] e dispensa de encarregado, salvo tratamento de [[alto risco]].","benefício mesmo com alto risco","A"],
["Res. 15/2024","Incidente: critérios","Afetar significativamente direitos [[e]] ter um critério, como dado sensível, financeiro ou de [[autenticação]].","tratar os requisitos como alternativos","A"],
["Res. 15/2024 ","Incidente: prazos","Comunicar em [[3 dias úteis]]; complementar em [[20 dias úteis]]; registro por [[5 anos]].","72 horas","A"],
["Res. 19/2024","Transferência","Cláusulas-padrão adotadas de forma [[integral e sem alteração]].","permitir ajuste pelas partes","A"],
["Res. 1/2021","Fiscalização","Monitoramento, orientação, [[prevenção]] e repressão. Orientar não é [[sanção]].","orientação como sanção leve","A"],
["Res. 1/2021 ","Processo sancionador","Defesa em [[10 dias úteis]]; recurso em [[10 dias úteis]].","15 dias ou dias corridos","A"],
["Res. 4/2023","Gravidade","Leve é [[residual]]. Grave exige circunstância adicional ou [[obstrução]].","obstrução como infração média","A"],
["Res. 4/2023 ","Reincidência e reduções","Período de [[5 anos]]. Específica: mesmo [[dispositivo]]. Quem renuncia ao recurso e paga no prazo reduz [[25%]].","contar da data do fato","A"],
["Res. 36/2026","Regimento","Fiscalização decide sanção em [[primeira instância]]; o Conselho Diretor julga o [[recurso]]. Vista por até [[30 dias]].","CNPD como instância recursal","A"],
["Enunciado 1/2023","Crianças e adolescentes","Cabem as bases dos arts. [[7º ou 11]], com prevalência do [[melhor interesse]].","consentimento como base única","A"]]},
{id:"eca",t:"ECA Digital",n:"Lei 15.211/2025",m:"eca",g:"eca1 eca2 eca3 eca4 eca5",u:PL+"_ato2023-2026/2025/lei/L15211.htm",
d:"Lei nova, sem histórico relevante no Cebraspe. Os selos são apostas, com base em prazos, vedações e competências, que a banca costuma explorar.",
a:[["1º","Alcance","Produto [[direcionado]] ou de [[acesso provável]] por crianças e adolescentes.","só o direcionado","A"],
["2º","Definições","Perfilamento, caixa de recompensa, rede social e supervisão parental.","trocar definições",""],
["3º e 4º","Princípios e fundamentos","Proteção prioritária, [[melhor interesse]] e privacidade.","afastar o papel dos pais",""],
["5º","Deveres gerais","Prevenção, proteção, [[informação]] e segurança.","dever só de reagir a denúncia",""],
["6º","Riscos a prevenir","Exploração sexual, violência, autolesão, apostas, álcool, tabaco e [[pornografia]].","lista restrita a crimes",""],
["7º","Padrão protetivo","Configuração mais protetiva [[por padrão]].","depender de ativação pelo usuário","A"],
["8º","Gestão de riscos","Avaliar riscos, classificar conteúdo e coibir uso [[compulsivo]].","tornar facultativo",""],
["9º","Conteúdo proibido","Verificação confiável, [[vedada a autodeclaração]].","autodeclaração com aviso","A"],
["10 e 11","Experiência por idade","Adequação à idade; o poder público pode atuar, com [[participação social]].","ato sem participação",""],
["12","Lojas e sistemas","Aferem idade e fornecem [[sinal de idade]].","dever só dos aplicativos",""],
["13","Uso dos dados de idade","Só para [[verificar a idade]].","uso em publicidade contextual","A"],
["14 e 15","Deveres dos aplicativos","Recebem o sinal e [[mantêm]] mecanismos próprios; a cadeia responde [[solidariamente]].","sinal isenta o aplicativo",""],
["16","Informação aos pais","Informar riscos, segurança e [[proteção de dados]].","informar só o titular",""],
["17","Supervisão parental","Ferramentas acessíveis, com aviso [[visível]] de que estão ativas.","supervisão oculta",""],
["18","Poderes dos responsáveis","Gerir conta, restringir [[compras]], ver contatos e tempo de uso.","acesso irrestrito a mensagens",""],
["19","Monitoramento infantil","Garantir inviolabilidade e [[informar]] a criança.","dispensar a informação",""],
["20","Caixa de recompensa","[[Vedada]] em jogo direcionado ou de acesso provável.","permitida com aviso de chances","A"],
["21","Jogos com interação","Interação [[limitada por padrão]].","liberada por padrão",""],
["22","Publicidade","Vedados perfilamento e [[análise emocional]] para anúncio.","permitir com consentimento dos pais","A"],
["23","Monetização","Vedado impulsionar conteúdo que [[sexualize]] crianças.","permitir com classificação",""],
["24","Conta vinculada","Até [[16 anos]], conta ligada à de um responsável.","12, 14 ou 18 anos","A"],
["25 e 26","Dados em redes","Regras documentadas; vedado perfil comportamental para [[publicidade]].","vedação de todo tratamento",""],
["27","Exploração sexual","Remover, [[comunicar às autoridades]] e reter dados.","só remover",""],
["28","Canal de denúncia","Mecanismo acessível para notificar violações.","canal pago ou restrito",""],
["29","Remoção","Após comunicação, [[sem ordem judicial]]. Notificação não pode ser [[anônima]].","exigir ordem judicial","A"],
["30","Contestação","Autor do conteúdo pode [[contestar]] a retirada.","negar contraditório",""],
["31","Transparência","Relatório [[semestral]], acima de [[1 milhão]] de usuários crianças e adolescentes.","anual, ou para todos","A"],
["32 e 33","Abuso de denúncias","Coibir uso abusivo e informar regras.","punir toda denúncia recusada",""],
["34","Autoridade","Fiscaliza a lei; [[vedada]] a vigilância massiva.","autorizar monitoramento geral",""],
["35","Sanções","Advertência e [[multa]]: autoridade administrativa. Suspensão e proibição: [[Judiciário]]. Até [[10%]] do faturamento.","ANPD suspende a atividade; multa de 2%","A"],
["36-A","Destino das multas","Fundo Nacional para a [[Criança e o Adolescente]], por cinco anos.","Fundo de Direitos Difusos","A"],
["37 a 39","Regulamento e proporcionalidade","Obrigações variam com [[porte]], funcionalidade e controle do conteúdo.","deveres idênticos para todos",""],
["40 e 41-A","Estrangeiros e vigência","Representante legal no [[País]]; vigência em [[17 de março de 2026]].","dispensar representante",""]]},
{id:"deca",t:"Decreto do ECA Digital",n:"Decreto 12.880/2026",m:"eca",g:"eca1 eca2 eca3",u:"https://www2.camara.leg.br/legin/fed/decret/2026/decreto-12880-18-marco-2026-798813-publicacaooriginal-178481-pe.html",
d:"Norma nova, sem histórico. Priorize aferição de idade, design e publicidade.",
a:[["1º e 2º","Objeto e conceitos","Aferição é [[gênero]]; verificação tem alto grau de [[confiabilidade]].","sinônimos","A"],
["3º a 8º","Política nacional","Princípios, objetivos, plano [[trienal]] e comitê intersetorial.","plano anual",""],
["9º","Uso excessivo","Coibir ocultação de pausas, reprodução automática e notificações [[excessivas]].","permitir com supervisão","A"],
["10","Práticas manipulativas","A [[ANPD]] atua contra manipulação e engano.","competência só do Judiciário",""],
["11","IA conversacional","Informar que o sistema é [[automatizado]] e prevenir manipulação.","aviso facultativo","A"],
["12 a 14","Classificação e conteúdo impróprio","Classificação indicativa, segurança por padrão e supervisão.","tratar impróprio como proibido",""],
["15 a 19","Conteúdo proibido","Verificação [[eficaz]]; autodeclaração vedada; rede oferece versão sem esse conteúdo ou verifica idade.","basta autodeclarar","A"],
["20 a 22","Lojas e dispensas","Lojas barram apostas não autorizadas; há dispensas para conteúdo [[editorial]].","verificação para todo conteúdo",""],
["23","Jogos com caixa de recompensa","Exigem [[verificação de idade]].","livre com aviso",""],
["24","Critérios da aferição","Proporcionalidade, eficácia e [[minimização]] de dados.","coletar o máximo por segurança",""],
["25 e 26","Sinal de idade","[[Gratuito]] e mínimo; o provedor recebe e adequa a experiência.","sinal com data de nascimento","A"],
["27 a 30","Contestação e certificação","Usuário [[contesta]] a idade; a ANPD regula a certificação.","resultado definitivo",""],
["31 a 33","Publicidade","Abusiva a que explora a [[falta de julgamento]]; vedados perfilamento e realidade aumentada.","vedar toda publicidade",""],
["34 e 35","Criança em conteúdo monetizado","Rotina explorada de forma habitual exige [[autorização judicial]].","basta autorização dos pais","A"],
["36 a 39","Centro de triagem","Notificações recebidas pela [[Polícia Federal]].","recebidas pela ANPD",""],
["40","Falha isolada","Sanção por falha [[reincidente]]; a isolada não basta.","punir um único erro","A"],
["41 a 46","Notificação","Mecanismo gratuito; remoção imediata a pedido de legitimados; entidades [[habilitadas pela ANPD]].","entidade sem habilitação",""],
["47 a 54","Avaliação e vigência","Avaliação de impacto com resumo [[público]] e implantação por etapas.","avaliação sigilosa",""]]},
{id:"mci",t:"Marco Civil da Internet",n:"Lei 12.965/2014",m:"dig",g:"mci1 mci2 dig2",u:PL+"_ato2011-2014/2014/lei/l12965.htm",
f:["196 questões, todas as bancas",TEA,[["Arts. 9º a 23",67],["Arts. 1º a 6º",54],["Arts. 7º e 8º",30],["Assuntos mesclados",28],["Arts. 24 a 28",16],["Disposições finais",1]]],
d:"O levantamento não separa o Cebraspe. Um terço das questões veio dos arts. 9º a 23: neutralidade, registros e responsabilidade.",
a:[["1º e 2º","Fundamento","Respeito à [[liberdade de expressão]] no caput.","proteção de dados como fundamento do caput",""],
["3º e 4º","Princípios e objetivos","Neutralidade, privacidade e dados são [[princípios]]; acesso a todos é [[objetivo]].","trocar princípio por objetivo",""],
["5º e 6º","Conceitos","Registro de conexão: [[data, hora, duração e IP]].","incluir conteúdo no registro",""],
["7º","Direitos do usuário","Conexão só é suspensa por [[débito]] dela decorrente. Comunicação armazenada: [[ordem judicial]].","requisição administrativa basta","D"],
["8º","Nulidade de cláusulas","Nula a que ofende sigilo ou nega [[foro brasileiro]] em contrato de adesão.","cláusula válida se houver aceite",""],
["9º","Neutralidade","Tratamento [[isonômico]] dos pacotes; exceções: requisito técnico e [[emergência]].","discriminar por conteúdo","D"],
["10","Guarda e sigilo","Conteúdo só por ordem judicial; [[dados cadastrais]] podem ser requisitados por autoridade competente.","ordem judicial para tudo","D"],
["11","Lei brasileira","Basta [[um]] ato de coleta ou tratamento no Brasil.","exigir sede no Brasil",""],
["12","Sanções","Advertência, multa de até [[10%]], suspensão e proibição.","2% do faturamento",""],
["13","Registro de conexão","[[1 ano]]; guarda não pode ser transferida a terceiros.","6 meses","D"],
["14","Vedação na conexão","Provedor de conexão [[não guarda]] registros de acesso a aplicações.","permitido com consentimento","D"],
["15","Registro de aplicação","[[6 meses]], para pessoa jurídica com fins [[econômicos]].","1 ano, ou todo provedor","D"],
["16 e 17","Limites da guarda","Vedado dado [[excessivo]]; não guardar, quando facultativo, não gera responsabilidade.","guarda livre com aceite",""],
["18","Provedor de conexão","[[Não]] responde por conteúdo de terceiros.","responde após notificação","D"],
["19","Provedor de aplicação","Lei fala em ordem judicial, mas o STF declarou inconstitucionalidade [[parcial]]. Honra: ordem [[judicial]].","aplicar só o texto da lei","D"],
["20 e 21","Contraditório e conteúdo íntimo","Informar o autor; conteúdo íntimo sai por [[notificação]] do participante ou representante.","exigir ordem judicial para conteúdo íntimo",""],
["22 e 23","Requisição judicial","[[Fundados indícios]], utilidade e período.","pedido genérico",""],
["24 a 28","Poder Público","Diretrizes: governança multiparticipativa, [[interoperabilidade]] e padrões abertos.","preferência por padrões fechados",""]]},
{id:"plat",t:"Decreto das plataformas",n:"Decreto 8.771/2016, com o Decreto 12.975/2026",m:"dig",g:"mci2",u:PL+"_ato2023-2026/2026/decreto/D12975.htm",
d:"Regras novas, sem histórico de questões. Estude junto com a tese do STF.",
a:[["15-A","Porta lógica","Guardar a [[porta lógica]] junto com o IP.","IP isolado basta",""],
["16-A","Deveres gerais","[[Representante legal]] e canal de denúncia.","canal só para assinantes",""],
["16-B","Falha sistêmica","Conteúdos graves; conteúdo [[isolado]] não basta.","um post prova a falha","A"],
["16-C","Riscos sistêmicos","Monitorar e [[gerir]] riscos.","avaliar só após dano",""],
["16-D","Notificação","Requisitos sob pena de [[nulidade]].","notificação genérica vale",""],
["16-E e 16-F","Procedimento","Confirmar, decidir, comunicar e permitir [[contestação]]; coibir abuso.","retirar sem avisar",""],
["16-G","Crimes notificados","Retirar, salvo [[dúvida razoável]].","retirar sempre","A"],
["16-H e 16-I","Autoria e diligência","Vedado punir só por manter ou remover [[item isolado]].","ANPD julga cada post",""],
["16-J","Ordem judicial","Hipótese residual; [[réplicas idênticas]] dispensam nova ordem.","nova ordem para cada cópia","A"],
["16-K e 16-L","Anúncios pagos","[[Presunção]] de responsabilidade, afastada por diligência.","exigir notificação prévia","A"],
["16-M","Guarda de anúncios","[[1 ano]].","6 meses",""],
["16-N","Publicidade fraudulenta","Retirada mediante [[notificação]].","ordem judicial",""],
["16-O","Exclusões","E-mail, mensagem privada e reunião [[restrita]].","incluir e-mail","A"],
["16-P","Pequenos provedores","Critérios [[diferenciados]].","isenção total",""],
["19-A","ANPD","Regula, fiscaliza e apura [[infrações]].","competência da Anatel","A"],
["20-A","Transparência","Termos com devido processo e [[relatórios]].","relatório facultativo",""]]},
{id:"mul",t:"Mulheres no ambiente digital",n:"Decreto 12.976/2026",m:"dig",g:"mci3",u:PL+"_ato2023-2026/2026/decreto/D12976.htm",
d:"Quinze artigos: dá para ler inteiro em 20 minutos. Sem histórico.",
a:[["1º e 2º","Diretrizes e princípios","Não discriminação, centralidade da vítima e [[não revitimização]].","exigir confronto com o autor",""],
["3º","Definições","Conteúdo íntimo inclui o produzido por [[IA]].","excluir deepfake","A"],
["4º a 6º","Falha sistêmica e notificação","Remover, avisar sobre o [[Ligue 180]] e comunicar as partes.","Disque 100",""],
["7º","Conteúdo íntimo","Remoção em até [[2 horas]] após a notificação.","24 horas","A"],
["8º","Ataque coordenado","Reduzir alcance [[de ofício]].","depender de denúncia","A"],
["9º e 10","IA","Vedado gerar conteúdo íntimo; bloquear [[pedidos]].","permitir com aviso",""],
["11 a 15","Transição e ANPD","Prazos transitórios; a [[ANPD]] regula e fiscaliza.","competência do Ministério das Mulheres",""]]},
{id:"proc",t:"Processo administrativo",n:"Lei 9.784/1999",m:"adm",g:"adm5 adm2",u:PL+"leis/l9784.htm",s:"https://noticias.decorandoaleiseca.com.br/lei-9-784-99-mapeada-os-artigos-mais-cobrados-em-concursos-2025-2026/",
f:["417 questões do Cebraspe, nível superior",TEA,[["Arts. 1º a 4º",119],["Competência, arts. 11 a 17",107],["Trâmite do processo",97],["Recurso e revisão",94]]],
d:"Outro levantamento, de várias bancas em 2025 e 2026, aponta os arts. 2º, 3º, 4º, 13 e 14 como os mais repetidos.",
a:[["1º","Alcance","Administração federal direta e indireta; Legislativo e Judiciário na função [[administrativa]].","excluir os outros Poderes",""],
["2º","Princípios e critérios","Impulsão [[de ofício]]; vedada aplicação [[retroativa]] de nova interpretação.","permitir retroação","D"],
["3º","Direitos do administrado","Advogado é [[facultativo]], salvo quando a lei exigir.","advogado obrigatório","D"],
["4º","Deveres do administrado","Lealdade, urbanidade, boa-fé e [[não agir de modo temerário]].","dever apresentado como direito","D"],
["5º a 10","Início e interessados","De [[ofício ou a pedido]]; recusa imotivada de documento é vedada.","só a pedido",""],
["11 e 12","Competência","[[Irrenunciável]]; pode delegar mesmo sem [[subordinação]].","exigir hierarquia","D"],
["13","Indelegáveis","Atos [[normativos]], decisão de [[recursos]] e competência [[exclusiva]].","competência privativa","D"],
["14","Ato de delegação","Publicado; [[revogável]] a qualquer tempo; ato é do [[delegado]].","ato atribuído ao delegante","D"],
["15 a 17","Avocação e início","Avocação [[temporária]] e excepcional; sem competência definida, começa no [[menor]] grau.","começa no maior grau",""],
["18 e 19","Impedimento","Interesse, atuação anterior ou litígio. Omitir é falta [[grave]].","amizade íntima","D"],
["20 e 21","Suspeição","Amizade íntima ou inimizade [[notória]]; recurso [[sem]] efeito suspensivo.","chamar de impedimento",""],
["22 a 25","Forma, tempo e lugar","Sem forma determinada, salvo lei; prazo geral de [[5 dias]], até o dobro.","forma sempre solene",""],
["26 a 28","Intimação","Antecedência mínima de [[3 dias úteis]].","5 dias corridos",""],
["29 a 47","Instrução","Prova ilícita é vedada; alegações finais em [[10 dias]].","confissão ficta pela ausência",""],
["48 e 49","Dever de decidir","[[30 dias]], prorrogáveis por igual período com motivação.","silêncio vale como deferimento",""],
["50","Motivação","Exigida ao negar direitos, impor sanção, decidir recurso e [[anular]]; pode ser por [[remissão]].","vedar motivação por remissão",""],
["51 e 52","Desistência e extinção","Escrita, total ou parcial; [[não impede]] o prosseguimento por interesse público.","extinção automática",""],
["53 a 55","Anular, revogar, convalidar","Decadência de [[5 anos]], salvo [[má-fé]].","prazo de 3 anos ou sem ressalva","A"],
["56 a 60","Recurso","Prazo de [[10 dias]]; reconsideração em [[5]]; no máximo [[3]] instâncias.","15 dias; caução como regra","D"],
["61 a 64-B","Efeitos","Em regra [[sem]] efeito suspensivo; pode [[agravar]], com ciência prévia.","vedar agravamento no recurso","D"],
["65","Revisão","A qualquer tempo, com fato novo; [[não]] agrava a sanção.","prazo de 5 anos",""],
["66 a 69-A","Prazos e prioridade","Exclui o dia do começo e [[inclui]] o do vencimento; prioridade a [[60 anos]] ou mais.","contar em dias úteis",""]]},
{id:"serv",t:"Servidores federais",n:"Lei 8.112/1990",m:"adm",g:"adm4 eti",u:PL+"leis/l8112cons.htm",s:"https://www.threads.com/@decorandoaleiseca",
f:["Assertivas do Cespe, de 2015 a 2018",["Estratégia Concursos","https://concursos.estrategia.com/portal/edital-pcdf-lei-8112-e-lei-8429/"],[["Penalidades, arts. 127 a 142",51],["Provimento, arts. 24 a 30",36],["Deveres e proibições, 116 e 117",26]]],
d:"Em outro levantamento, com 136 questões do Cebraspe, os líderes são os arts. 24, 116, 13, 25 e 8º. Os dois apontam provimento e regime disciplinar.",
a:[["5º","Requisitos do cargo","Idade mínima de [[18 anos]]; reserva de até [[20%]] para pessoa com deficiência.","21 anos","D"],
["8º","Provimento","Nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e [[recondução]].","incluir ascensão ou transferência","D"],
["9º a 12","Nomeação e concurso","Validade de até [[2 anos]], prorrogável [[uma]] vez.","prorrogações sucessivas",""],
["13","Posse","[[30 dias]] do provimento; pode ser por [[procuração]] específica.","15 dias; procuração vedada","D"],
["15","Exercício","[[15 dias]] da posse; se não entrar, é [[exonerado]].","demitido",""],
["20 a 22","Estágio e estabilidade","Pela Constituição, estabilidade após [[3 anos]].","2 anos, como no texto antigo",""],
["24","Readaptação","Limitação [[física ou mental]] verificada em inspeção; cargo de atribuições [[afins]].","chamar de reversão","D"],
["25 a 27","Reversão","Retorno do [[aposentado]].","retorno do demitido","D"],
["28","Reintegração","Invalidação da [[demissão]], com ressarcimento de [[todas as vantagens]].","sem efeitos financeiros","D"],
["29","Recondução","Servidor [[estável]]: inabilitação em outro estágio ou reintegração do anterior.","alcançar não estável","D"],
["30 a 32","Aproveitamento","Retorno do servidor em [[disponibilidade]].","retorno do aposentado",""],
["33 a 35","Vacância","Inclui [[promoção]] e readaptação, que também são provimento.","excluir a promoção",""],
["36","Remoção","A pedido ou de ofício, no mesmo [[quadro]].","deslocar o cargo, que é redistribuição","D"],
["41","Remuneração","Vencimento mais vantagens [[permanentes]].","incluir toda indenização",""],
["116","Deveres","Cumprir ordens, exceto as [[manifestamente ilegais]]; representar contra abuso.","obediência absoluta","D"],
["117","Proibições","Valer-se do cargo, [[proceder de forma desidiosa]], recusar fé a documentos.","toda proibição gera demissão","D"],
["118 a 120","Acumulação","Só nas hipóteses da [[Constituição]], com horário compatível.","livre com compatibilidade",""],
["121 a 126-A","Responsabilidades","Esferas [[independentes]]; absolvição por [[inexistência do fato ou negativa de autoria]] afasta a administrativa.","absolvição por falta de provas vincula","D"],
["127 a 131","Penas leves","Suspensão de até [[90 dias]]; registros cancelados após [[3]] e [[5]] anos.","120 dias",""],
["132 a 140","Demissão","Abandono: mais de [[30 dias consecutivos]]. Inassiduidade: [[60 dias]] em 12 meses.","trocar os números","D"],
["141 e 142","Competência e prescrição","[[5 anos]], [[2 anos]] e [[180 dias]].","trocar suspensão por advertência","D"],
["143 a 182","Processo disciplinar","Comissão de [[3]] servidores estáveis; prazo de [[60 dias]], prorrogável.","comissão com servidor não estável",""]]},
{id:"imp",t:"Improbidade",n:"Lei 8.429/1992 e ADIs 7.156 e 7.236",m:"adm",g:"adm6",u:PL+"leis/l8429.htm",
f:["1.461 questões do Cebraspe",TEC,[["Atos, arts. 9º a 11",407],["Disposições gerais, 1º a 8º-A",271],["Processo, arts. 14 a 18-A",137],["Penas, art. 12",120],["Arts. 19 a 22",56],["Prescrição, art. 23",43]]],
d:"O gráfico mostra só os blocos da própria lei. Questões anteriores a julho de 2026 podem ter gabarito superado pelo STF.",
a:[["1º","Dolo","Só conduta [[dolosa]]; divergência de interpretação exige leitura atualizada com o STF.","culpa grave","D"],
["2º e 3º","Sujeitos","Agente público e particular que [[induza ou concorra]] dolosamente.","particular só com agente condenado",""],
["8º e 8º-A","Sucessor","Responde até o limite da [[herança]] ou do patrimônio transferido.","responsabilidade ilimitada",""],
["9º","Enriquecimento ilícito","Vantagem patrimonial [[indevida]].","exigir dano ao erário","D"],
["10","Lesão ao erário","Ação ou omissão [[dolosa]] com perda patrimonial [[efetiva]].","forma culposa","D"],
["11","Princípios","Rol [[taxativo]]; sem suspensão de direitos políticos.","rol exemplificativo","D"],
["12","Sanções","Direitos políticos: até [[14]] anos no art. 9º e [[12]] no art. 10. Multa no art. 11: até [[24]] vezes a remuneração. STF: a perda da função alcança [[todas]] as funções, salvo exceção fundamentada.","trocar os prazos","D"],
["14 a 18-A","Ação","Ministério Público [[e ente lesado]] têm legitimidade.","exclusividade do Ministério Público",""],
["21","Outras esferas","Absolvição criminal não encerra a ação de modo [[automático]], segundo o STF.","efeito automático",""],
["23","Prescrição","[[8 anos]]; após interrupção recomeça [[inteiro]]; teto de [[20 anos]] segundo o STF.","recomeça pela metade","A"]]},
{id:"lai",t:"Acesso à informação",n:"Lei 12.527/2011",m:"adm",g:"adm7",u:PL+"_ato2011-2014/2011/lei/l12527.htm",
f:["412 questões do Cebraspe",TEC,[["Restrições, arts. 21 a 31",113],["Pedido e recurso, arts. 10 a 20",85],["Arts. 1º a 5º",82],["Divulgação, arts. 6º a 9º",77],["Assuntos mesclados",33],["Responsabilidades, 32 a 34",16],["Arts. 35 a 47",6]]],
d:"Sigilo é o bloco líder. A distribuição entre os quatro primeiros blocos é equilibrada: leia a lei inteira.",
a:[["1º e 2º","Alcance","Todos os Poderes e entes; entidade privada quanto aos [[recursos públicos]] recebidos.","excluir entidade privada",""],
["3º","Diretrizes","Publicidade como [[preceito geral]] e sigilo como exceção.","inverter",""],
["4º e 5º","Conceitos","Primariedade, integridade, [[autenticidade]] e disponibilidade.","trocar definições",""],
["6º e 7º","Direito de acesso","Parte não sigilosa é liberada por [[certidão, extrato ou cópia]].","negar o documento todo",""],
["8º e 9º","Transparência ativa","Divulgar [[independentemente de pedido]]; município com até [[10 mil]] habitantes é dispensado do site.","divulgar só a pedido","D"],
["10","Pedido","Identificação sim; [[motivos]] não.","exigir motivação","D"],
["11 a 14","Prazos do pedido","[[20 dias]], mais [[10]] com justificativa; serviço [[gratuito]].","30 mais 15","D"],
["15 a 20","Recursos","[[10 dias]] para recorrer; autoridade decide em [[5]]; depois, CGU.","recurso direto ao Judiciário","D"],
["21 e 22","Limites ao sigilo","Não se nega informação para tutela de [[direitos fundamentais]].","sigilo prevalece sempre",""],
["23","Hipóteses de sigilo","Risco à segurança da [[sociedade ou do Estado]].","constrangimento a autoridade",""],
["24","Prazos","Ultrassecreta [[25]], secreta [[15]], reservada [[5]].","trocar os graus","D"],
["25 a 30","Classificação","Reservada admite mais autoridades; ultrassecreta é a mais restrita. Reavaliação periódica.","qualquer servidor classifica",""],
["31","Informação pessoal","Restrição de até [[100 anos]]; consentimento dispensado em hipóteses legais.","25 anos","D"],
["32 a 34","Responsabilidade","Recusa indevida é ilícito; entidade responde [[diretamente]] pelos danos.","só advertência",""]]},
{id:"ag",t:"Lei das Agências",n:"Lei 13.848/2019",m:"reg",g:"reg2 reg4",u:PL+"_ato2019-2022/2019/lei/L13848.htm",
d:"No levantamento da Anatel havia só 5 questões do Cebraspe sobre esta lei. A amostra é pequena, então os selos são apostas.",
a:[["1º e 2º","Alcance","Lista de agências [[federais]], agora com a [[ANPD]].","ANPD fora da lista",""],
["3º","Natureza especial","Ausência de [[tutela]] ou subordinação; investidura a [[termo]].","subordinação ao ministério","A"],
["4º e 5º","Proporcionalidade e motivação","Medidas na medida do [[interesse público]]; decisões fundamentadas.","dispensar motivação técnica",""],
["6º","Impacto regulatório","AIR [[antes]] de norma de interesse geral.","AIR após a norma",""],
["7º","Colegiado","Decisão por [[maioria absoluta]].","maioria simples","A"],
["8º","Reuniões","Pauta com [[3 dias úteis]] de antecedência; gravação em até [[15 dias úteis]].","reunião secreta como regra",""],
["9º","Consulta pública","Mínimo de [[45 dias]]; posição em [[30 dias úteis]].","30 dias; consulta opcional","A"],
["10 a 12","Audiência e relatórios","Audiência é [[opcional]]; aviso com [[5 dias úteis]].","audiência obrigatória",""],
["13 a 16","Controle e contas","Controle externo pelo [[Congresso]], com o TCU; relatório anual em até [[90 dias]].","controle pela Presidência",""],
["17 a 20","Planos","Estratégico: [[quadrienal]]. Gestão: [[anual]].","trocar as periodicidades","A"],
["21","Agenda regulatória","Temas [[prioritários]] para normatizar.","lista de normas aprovadas",""],
["22 a 24","Ouvidor","Mandato de [[3 anos]], [[sem]] recondução.","2 anos com recondução","A"],
["25 a 31","Concorrência e consumidor","Agência comunica infração econômica [[imediatamente]].","agência julga o cartel",""],
["32 a 35","Ajustamento e cooperação","Termo de ajustamento com força [[executiva]]; descentralização por acordo.","TAC sem força executiva",""]]},
{id:"dir",t:"Dirigentes das agências",n:"Lei 9.986/2000",m:"reg",g:"reg2",u:PL+"leis/l9986.htm",
d:"Lei curta. Decore mandato, vedações e quarentena.",
a:[["4º e 5º","Colegiado e escolha","Presidente da República indica; [[Senado]] aprova; experiência e formação exigidas.","escolha pelo ministro",""],
["6º","Mandato","[[5 anos]], [[vedada]] a recondução, com ressalva legal.","4 anos com recondução","A"],
["8º","Quarentena","[[6 meses]], com remuneração [[compensatória]].","12 meses sem remuneração","A"],
["8º-A","Quem não pode ser indicado","Campanha ou decisão partidária nos últimos [[36 meses]]; ministro; dirigente [[sindical]].","24 meses","A"],
["8º-B","Vedações no cargo","Vedadas outra atividade e participação em empresa do setor; magistério é [[admitido]] se compatível.","vedar magistério",""],
["9º","Perda do mandato","Renúncia, condenação ou PAD, e violação das [[vedações]].","livre exoneração",""],
["10","Vacância e substituição","Substituição por lista e prazo legal.","cargo vago paralisa a agência",""]]},
{id:"lindb",t:"LINDB",n:"Decreto-Lei 4.657/1942, arts. 20 a 30",m:"reg",g:"reg3",u:PL+"decreto-lei/del4657compilado.htm",
d:"O edital cita estes artigos nas básicas. Selos por aposta.",
a:[["20","Consequências práticas","Vedado decidir por [[valores abstratos]] sem considerar as consequências.","vedar o uso de princípios","A"],
["21","Invalidação","Indicar de modo [[expresso]] as consequências jurídicas e administrativas.","consequências só no recurso",""],
["22","Dificuldades reais","Considerar [[obstáculos]] do gestor e sanções da mesma natureza.","responsabilidade abstrata",""],
["23","Transição","Nova interpretação prevê regime de [[transição]], quando indispensável.","aplicação imediata sempre","A"],
["24","Orientação da época","Vedado invalidar situação plena por [[mudança posterior]] de orientação.","aplicar a orientação nova",""],
["26","Compromisso","Oitiva do órgão [[jurídico]]; não desonera de forma [[permanente]].","desoneração permanente",""],
["27","Compensação","Por benefícios indevidos ou prejuízos [[anormais ou injustos]].","só por dolo",""],
["28","Responsabilidade","[[Dolo]] ou [[erro grosseiro]].","qualquer culpa","A"],
["29","Consulta pública","[[Pode]] preceder norma, salvo mera organização interna.","obrigatória",""],
["30","Segurança jurídica","Súmulas e respostas são [[vinculantes]] para o próprio órgão, até revisão.","caráter só opinativo","A"]]},
{id:"le",t:"Liberdade Econômica",n:"Lei 13.874/2019",m:"reg",g:"reg3",u:PL+"_ato2019-2022/2019/lei/L13874.htm",
d:"Leia os arts. 1º a 5º. Selos por aposta.",
a:[["1º","Alcance","Interpreta-se em favor da [[liberdade econômica]] e da boa-fé.","interpretação restritiva",""],
["2º","Princípios","Intervenção [[subsidiária e excepcional]]; [[vulnerabilidade]] do particular perante o Estado.","intervenção como regra","A"],
["3º","Direitos","Baixo risco [[sem ato público]] de liberação; aprovação [[tácita]] após o prazo.","licença prévia para tudo","A"],
["4º","Abuso regulatório","Vedado criar [[reserva de mercado]] ou exigência sem finalidade.","permitir por interesse setorial",""],
["5º","Impacto regulatório","Norma de interesse geral precedida de [[análise de impacto]].","análise posterior",""]]},
{id:"eti",t:"Ética e conflito de interesses",n:"Decreto 1.171/1994 e Lei 12.813/2013",m:"eti",g:"eti",u:PL+"_ato2011-2014/2013/lei/l12813.htm",u2:["Decreto 1.171",PL+"decreto/d1171.htm"],
d:"No levantamento da Anatel, o Decreto 1.171 respondeu por 313 das 9.087 questões de Administrativo do Cebraspe.",
a:[["Dec. 1.171, I a XIII","Regras deontológicas","Decidir também entre o [[honesto e o desonesto]]; publicidade é requisito de eficácia, com ressalvas.","basta o legal e o ilegal",""],
["Dec. 1.171, XIV","Deveres","Resistir a pressões, ser assíduo e [[comunicar]] atos contrários ao interesse público.","sigilo sobre irregularidade",""],
["Dec. 1.171, XV","Vedações","Usar o cargo para favor, prejudicar reputação, [[retirar documento]] sem autorização.","retirar com aviso verbal",""],
["Dec. 1.171, XVI a XXIV","Comissão de Ética","Pena de [[censura]]; conceito amplo de servidor, [[mesmo sem remuneração]].","advertência ou demissão","D"],
["Lei 12.813, 3º","Conceitos","Conflito entre interesse público e privado; informação [[privilegiada]] é sigilosa ou relevante e de repercussão.","só informação classificada",""],
["Lei 12.813, 4º","Prevenção","Independe de [[lesão]] ao patrimônio ou de vantagem; na dúvida, [[consultar]].","exigir dano","A"],
["Lei 12.813, 5º","Situações","Vale [[mesmo em licença]] ou afastamento; parente até o [[3º grau]].","só em exercício","A"],
["Lei 12.813, 8º e 10","Fiscalização","Comissão de Ética Pública e [[CGU]]; regras alcançam [[todos]] os agentes do Executivo federal nos pontos indicados.","só altas autoridades",""]]},
{id:"cf",t:"Constituição",n:"Artigos ligados ao edital",m:"con",g:"con1 con2 con3 con4 con6",u:PL+"constituicao/constituicao.htm",
f:["3.200 questões do Cebraspe, nível superior",TEA,[["Art. 5º",874],["Remédios constitucionais",280],["Ordem econômica, 170 a 192",278],["Jurisprudência",226],["Teoria da Constituição",144]]],
d:"O gráfico traz só os blocos que interessam ao seu edital. O art. 5º, sozinho, passa de um quarto da amostra.",
a:[["5º, IV a XII","Expressão, intimidade e sigilo","Vedado o [[anonimato]]; interceptação telefônica só para investigação ou instrução [[penal]].","interceptação em processo cível","D"],
["5º, XXII a XXXVI","Propriedade e segurança jurídica","Requisição: indenização [[ulterior]], se houver dano.","indenização prévia",""],
["5º, LIV a LXXIX","Processo, remédios e dados","Habeas data: dados da pessoa do [[impetrante]]. Proteção de dados: inciso [[LXXIX]].","dados de terceiros","D"],
["21 e 22","Competências da União","Organizar e fiscalizar: art. [[21, XXVI]]. Legislar: [[privativa]], art. 22, XXX.","competência concorrente","A"],
["37","Administração pública","Lei [[cria]] autarquia e [[autoriza]] estatal; § 6º: responsabilidade [[objetiva]].","lei cria estatal","D"],
["38 a 41","Servidores","Estabilidade após [[3 anos]]; reintegração do estável invalida a demissão.","2 anos",""],
["49 e 70 a 71","Controle externo","Congresso [[susta]] ato que exorbita; contas com o [[TCU]].","TCU julga contas do Presidente",""],
["60","Emendas","[[3/5]], dois turnos; sem emenda em intervenção, defesa ou sítio.","sanção presidencial","A"],
["97 e 102 a 103","Controle de constitucionalidade","Reserva de plenário: maioria [[absoluta]]; ADC só para norma [[federal]].","ADC de lei estadual","A"],
["163 a 169","Finanças","Banco Central [[não]] financia o Tesouro; PPA, LDO e LOA são de iniciativa do [[Executivo]].","iniciativa parlamentar",""],
["170 a 175","Ordem econômica","Planejamento: [[determinante]] ao setor público e [[indicativo]] ao privado; art. 175 exige [[licitação]].","planejamento obrigatório ao privado","D"]]},
{id:"dig",t:"Consumo e processo eletrônico",n:"CDC e Lei 11.419/2006",m:"dig",g:"dig",u:PL+"leis/l8078compilado.htm",u2:["Lei 11.419",PL+"_ato2004-2006/2006/lei/l11419.htm"],
d:"Bloco curto, só das específicas. Selos por aposta.",
a:[["CDC, 6º e 14","Direitos e serviço","Responsabilidade [[objetiva]] pelo defeito do serviço; inversão do ônus a critério do [[juiz]].","responsabilidade por culpa",""],
["CDC, 43","Bancos de dados","Acesso do consumidor e correção; informação negativa por até [[5 anos]].","10 anos",""],
["CDC, 49","Arrependimento","[[7 dias]] em compra fora do estabelecimento, [[sem]] motivo.","exigir defeito","A"],
["Lei 11.419, 1º a 3º","Assinatura e prazo","Petição válida até as [[24 horas]] do último dia.","fim do expediente forense",""],
["Lei 11.419, 4º e 5º","Publicação e intimação","Publicação no primeiro dia útil [[após]] a disponibilização; intimação automática em [[10 dias corridos]].","mesmo dia da disponibilização","A"]]},
{id:"dlai",t:"Decreto da LAI",n:"Decreto 7.724/2012",m:"adm",g:"adm7",u:"https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/decreto/d7724.htm",
d:"Está escrito no edital. Regulamenta a lei só no Executivo federal. Selos por aposta: compare sempre com a Lei 12.527.",
a:[["1º a 6º","Alcance e conceitos","Vale para o [[Poder Executivo federal]]. Não alcança informação [[sigilosa por outra lei]].","aplicar a estados e municípios",""],
["7º a 10","Transparência ativa e SIC","Divulgação [[independentemente]] de pedido; o SIC recebe, registra e orienta.","divulgação só mediante pedido",""],
["11 a 14","Pedido","Não se atende pedido [[genérico]], [[desproporcional]] ou que exija trabalho adicional. Vedado exigir [[motivos]].","exigir justificativa do interessado","A"],
["15 a 18","Prazos","[[20 dias]], mais [[10]], com justificativa [[antes]] do fim do prazo inicial.","justificar a prorrogação depois do vencimento","A"],
["19 e 20","Negativa e documento preparatório","Acesso ao documento preparatório [[a partir da edição]] do ato ou decisão.","sigilo permanente do parecer","A"],
["21 a 24","Recursos e reclamação","Autoridade superior, autoridade máxima, [[CGU]] e [[Comissão Mista]]. Omissão gera [[reclamação]], a partir de 30 dias do pedido.","recorrer direto à Comissão Mista","A"],
["25 a 30","Classificação e competência","Prazos de [[25, 15 e 5]] anos. [[Vedada]] a delegação nos graus ultrassecreto e secreto; admitida no reservado.","delegação do grau secreto, que a lei admite e o decreto proíbe","A"],
["31 a 38","TCI e reavaliação","Cópia do TCI à Comissão Mista em [[30 dias]], nos graus ultrassecreto e secreto. Documento com graus diferentes segue o [[mais elevado]].","graus tratados pela média",""],
["45 a 54","Comissão Mista","Revisão a cada [[4 anos]]; sem deliberação, desclassificação [[automática]]. Prorrogação [[única]] do ultrassecreto.","renovação do grau secreto","A"],
["55 a 62","Informações pessoais","Restrição de até [[100 anos]], [[sem depender]] de classificação.","exigir classificação para restringir","A"],
["63 a 66","Entidades privadas e responsabilidade","Entidade que recebe [[recursos públicos]] deve publicar estatuto, dirigentes e ajustes.","excluir entidades sem fins lucrativos",""]]},
{id:"dsig",t:"Credenciamento e informação classificada",n:"Decreto 7.845/2012",m:"adm",g:"adm7",u:"https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/decreto/d7845.htm",
d:"Está escrito no edital e quase não aparece em cursos. Priorize credenciamento, necessidade de conhecer e expedição. Selos por aposta.",
a:[["1º a 6º","Conceitos e órgãos","Órgão central: [[Núcleo de Segurança e Credenciamento]], no [[GSI]].","atribuir à CGU ou à ANPD","A"],
["7º a 16","Credenciamento","Órgãos de registro nível [[1 e 2]] e postos de controle habilitam pessoas e entidades.","credencial dada por qualquer chefia",""],
["17 a 20","Acesso","Exige [[necessidade de conhecer]] e [[credencial]]. Sem credencial, só em caráter [[excepcional]], com termo de compromisso.","credencial basta","A"],
["21 a 31","Documento controlado e expedição","Envelope [[duplo]]; o externo [[não]] indica o grau de sigilo.","grau de sigilo no envelope externo","A"],
["32 a 45","Reprodução, guarda e sistemas","A reprodução recebe o [[mesmo grau]] de sigilo do original.","cópia com grau menor",""]]},
{id:"dcom",t:"Decreto do comércio eletrônico",n:"Decreto 7.962/2013",m:"dig",g:"dig",u:"https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm",
d:"Regulamenta o CDC na contratação pela internet. Atende ao item do edital sobre relações comerciais pela internet. Selos por aposta.",
a:[["1º a 3º","Informações no site","Nome, [[CPF ou CNPJ]], endereço físico e eletrônico, características e despesas, em local de [[destaque]].","exigir só e-mail de contato",""],
["4º","Atendimento facilitado","[[Sumário]] do contrato antes da contratação; resposta às demandas em até [[5 dias]]; segurança no tratamento de dados.","resposta em 30 dias","A"],
["5º","Arrependimento","Pela [[mesma ferramenta]] da contratação; rescinde os contratos [[acessórios]] sem ônus.","manter o seguro ou o financiamento","A"],
["6º a 9º","Oferta e sanções","Descumprimento sujeita às sanções do [[art. 56 do CDC]].","sanção penal automática",""]]}
];
const RG="https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd",DOU="https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-";
const RURL={1:RG+"/resolucao-cd-anpd-no1-2021",2:RG+"/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022",4:DOU+"4-de-24-de-fevereiro-de-2023-466146077",15:DOU+"15-de-24-de-abril-de-2024-556243024",18:DOU+"18-de-16-de-julho-de-2024-572632074",19:RG+"/resolucao-cd-anpd-no-19-de-23-de-agosto-de-2024",36:"https://higa.me/notas/regimento-interno-anpd"};
// Leitura por dia, a partir de 24/12/2026. Sem artigos: a lei toda. 21/3 e demais simulados ficam livres.
const LEITURA=`lgpd 1 4
lgpd 1 4
lgpd 5 5
lgpd 2 2;lgpd 6 6
lgpd 7 7
lgpd 8 10
lgpd 11 13
lgpd 14 16
lgpd 14 14
cf 37 37
lgpd 1 10
lgpd 17 19
lgpd 20 22
proc 48 52
proc 53 55
lgpd 23 26
lgpd 27 32;cf 5 22
lgpd 11 22
lgpd 33 36
lgpd 37 41
lgpd 42 45
serv 5 41
serv 116 143
res 18 18;res 2 2
lgpd 23 45
lgpd 46 51
res 15 15
res 19 19
proc 1 21
proc 22 69
proc 11 21
lgpd 46 51;proc 1 21
lgpd 52 54
res 1 1
res 4 4
lgpd 55 58
res 36 36
lgpd 52 54

eca 1 8
deca 1 14
eca 9 15
ag 1 16
dir
eca 16 18
eca 1 18
eca 19 26
eca 27 30;deca 31 54
eca 31 41
ag 17 35
cf 49 49
deca 15 30
eca 19 41
mci 1 12
mci 13 28
mci 18 23
plat
cf 60 60
cf 97 97

mul
mci 7 8;dcom
dig
imp
lai 1 20;dlai 1 24
lai 21 34;dlai 25 66;dsig
mul;imp
lindb
le
cf 37 38
cf 163 170
eti
res 1 1

lgpd 1 6
lgpd 7 16
lgpd 17 32
lgpd 33 45
lgpd 46 54
lgpd 55 58;res 36 36
res
eca 1 18
eca 19 41
mci
plat;mul
dig
deca

cf 37 37
proc 48 55
serv;proc 1 47
imp;lai
ag;dir
lindb;le;cf 5 22
cf 60 60
cf 97 170
lgpd 1 11
proc 1 21
eca 1 41
lai 10 31
eti

lgpd 1 22
lgpd 23 58
eca;deca
mci;plat;mul
proc;serv
ag;lindb

imp
res
lgpd 52 52;eca 35 36;mci 12 15
lgpd 55 58;ag 3 9
lgpd 5 7

`.split("\n");
