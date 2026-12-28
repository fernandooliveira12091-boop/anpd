// Sexto lote: Proteção de Dados, ANPD, ECA Digital, Marco Civil, Regulação e Ética em nível de prova. Casos fictícios.
// Mesmas marcas de questoes-3.js. Acrescente sempre no fim de cada lista. Carregar depois de questoes-5.js.
Object.assign(TEXTOS,{
k30:"Situação hipotética: A empresa Trilha, com sede no Uruguai e servidores no Chile, mantém aplicativo de corridas em português, com preços em reais. Em janeiro, um atleta argentino, de férias em Florianópolis, cadastrou-se e registrou frequência cardíaca. A empresa troca os nomes por códigos e guarda, em outro servidor, a tabela que liga código e pessoa. Um jornalista usou dados fornecidos por corredores para reportagem sobre segurança nas praias.",
k31:"Situação hipotética: A loja virtual Mirante pede, para entregar um livro, nome, endereço, religião e lista de contatos do celular. A política de privacidade diz que os dados serão usados \"para melhorar a experiência e outras finalidades\". Meses depois, a loja passou a enviar aos compradores sugestões de livros semelhantes, com opção de saída, e vendeu a lista de clientes a uma empresa de seguros. Quando uma cliente revogou o consentimento, a loja continuou a guardar a nota fiscal da compra.",
k32:"Situação hipotética: Uma escola de idiomas coleta a impressão digital dos alunos para controlar a entrada. O contrato menciona apenas \"interesse legítimo da escola\". Alunos de 8 e de 15 anos participam de um jogo no site, que exige informar a renda dos pais para avançar de fase. A escola obteve o telefone da mãe de uma criança para pedir autorização de uso do jogo, fez o contato e apagou o número em seguida. Uma operadora de saúde ofereceu dinheiro pelo histórico de faltas por doença.",
k33:"Situação hipotética: O banco digital Aroeira recusou, em segundos e sem participação humana, o pedido de crédito de Joana. Ela pediu a revisão da decisão e os critérios utilizados. O banco respondeu que nada informaria, por segredo comercial. Joana também solicitou a relação das empresas com as quais seus dados foram compartilhados e a portabilidade de seu histórico a outro banco. Sem resposta, enviou petição à ANPD, com os comprovantes dos pedidos.",
k34:"Situação hipotética: Um ministério compartilhou com outro a base completa de um programa de vacinação, sem indicar a finalidade, sob o argumento de que ambos pertencem à União. Uma empresa pública federal, que vende seguros em concorrência com o mercado, também opera, por lei, o pagamento de um auxílio emergencial. O mesmo ministério repassou dados a uma fundação privada contratada para aplicar as vacinas em áreas remotas, para esse único fim.",
k35:"Situação hipotética: O hospital Serra Azul, em Goiás, contratou empresa dos Estados Unidos para armazenar prontuários. As partes usaram as cláusulas-padrão aprovadas pela ANPD, mas retiraram o trecho sobre direitos do titular, por considerá-lo repetitivo. Um paciente pediu a íntegra das cláusulas. Outro paciente cadastrou-se diretamente no site de uma clínica de Lisboa, sem relação com o hospital.",
k36:"Situação hipotética: Na quinta-feira, a rede de farmácias Boa Vida confirmou que invasores copiaram CPF, senha de acesso e histórico de compras de 90 mil clientes. A empresa de nuvem contratada havia percebido a invasão e avisado a rede no mesmo dia. No mês anterior, um notebook com planilha de telefones comerciais de fornecedores havia sido perdido e recuperado horas depois, sem sinal de acesso; a rede concluiu que não havia risco relevante, não comunicou o fato e nada registrou.",
k37:"Situação hipotética: A plataforma Lume vendeu, sem base legal, dados de saúde de 2 milhões de usuários. A ANPD enviou um aviso, que foi ignorado, e depois instaurou processo sancionador. Só então a empresa interrompeu a venda, por iniciativa própria, antes da decisão de primeira instância. A área de fiscalização aplicou multa simples e determinou, na mesma decisão, a proibição total das atividades de tratamento, sem outra sanção anterior no caso. A empresa quer pagar logo a multa e também recorrer.",
k38:"Situação hipotética: Em abril de 2026, o Presidente da República indicou um nome para vaga aberta no Conselho Diretor da ANPD. Outro diretor cumpria mandato iniciado em 2024. No mesmo mês, o Ministro da Justiça e Segurança Pública anunciou que reformaria decisão sancionadora da agência, e o Conselho Nacional de Proteção de Dados aprovou texto que intitulou \"resolução obrigatória\" sobre uso de biometria, editado sem consulta pública."
});
const L6={
lgpd1:[
["A LGPD aplica-se ao tratamento dos dados do atleta argentino, embora a empresa, os servidores e o titular sejam estrangeiros.","C","Ele estava no Brasil na coleta, e o serviço é oferecido a pessoas aqui localizadas (art. 3º, II e III).","k30"],
["Ao substituir os nomes por códigos, a empresa anonimizou os dados e deixou de se sujeitar à LGPD.","E","É pseudonimização: a tabela de correspondência permite religar o dado à pessoa.","k30"],
["A frequência cardíaca registrada no aplicativo é dado pessoal sensível, por se referir à saúde.","C","Art. 5º, II. O fato de o aplicativo ser esportivo não muda a natureza do dado.","k30"],
["Se a reportagem tiver fins exclusivamente jornalísticos, o tratamento feito pelo jornalista fica fora do alcance da LGPD.","C","Art. 4º, II, a. Outras normas, como as de proteção da honra, continuam aplicáveis.","k30"],
["Por não ser dado sensível, a informação sobre a renda do titular pode ser tratada sem hipótese legal.","E","Todo dado pessoal exige base do art. 7º. Não ser sensível só afasta o art. 11."]],
lgpd2:[
["A exigência da lista de contatos para entregar um livro contraria o princípio da necessidade.","C","O dado não é necessário à finalidade.","k31"],
["A expressão “outras finalidades” atende ao princípio da finalidade, pois informa o titular sobre a possibilidade de usos futuros.","E","A finalidade deve ser específica e explícita. Fórmula aberta nada informa.","k31"],
["Um sistema protegido contra invasões, mas que induz usuários vulneráveis a condutas perigosas, pode respeitar o princípio da segurança e violar o da prevenção.","C","Segurança protege o dado. Prevenção evita danos decorrentes do tratamento."],
["A livre iniciativa e a livre concorrência são princípios enumerados no art. 6º da LGPD.","E","São fundamentos, no art. 2º, VI."],
["A não discriminação, na LGPD, não proíbe toda diferenciação baseada em dados, mas a realizada para fins ilícitos ou abusivos.","C","É a redação do art. 6º, IX."]],
lgpd3:[
["O envio de sugestões de livros semelhantes, com opção de saída, pode ser fundamentado no legítimo interesse, observada a expectativa dos clientes.","C","Há situação concreta, relação prévia, pouca intrusão e meio de oposição (art. 10).","k31"],
["A venda da lista de clientes à empresa de seguros está amparada pela mesma base que autorizou a entrega dos livros.","E","Finalidade incompatível e fora da expectativa. A execução do contrato não a cobre.","k31"],
["Depois da revogação do consentimento, a guarda da nota fiscal é irregular, pois a revogação alcança todos os dados do titular.","E","A guarda se apoia em obrigação legal, base autônoma, e o art. 16, I, admite a conservação.","k31"],
["O consentimento obtido em cláusula contratual escrita é válido ainda que sem destaque, se o contrato tiver sido assinado.","E","O art. 8º, § 1º, exige cláusula destacada das demais."],
["Dados tornados manifestamente públicos pelo titular dispensam o consentimento, mas o tratamento continua sujeito aos princípios e aos direitos do titular.","C","Art. 7º, § 4º."]],
lgpd4:[
["A coleta da impressão digital não pode se fundar no legítimo interesse, pois se trata de dado sensível.","C","Biometria consta do art. 5º, II, e o legítimo interesse não está no art. 11.","k32"],
["A exigência da renda dos pais para avançar no jogo viola regra expressa da LGPD quanto ao aluno de 8 anos.","C","Art. 14, § 4º: não se condiciona a participação de criança em jogos a dados além dos necessários.","k32"],
["A obtenção do telefone da mãe sem consentimento foi irregular, ainda que o número tenha sido usado uma vez e apagado.","E","É exceção do art. 14, § 3º: contato com os pais, uso único e sem armazenamento.","k32"],
["A venda do histórico de faltas por doença à operadora de saúde seria lícita, se os pais consentissem de forma genérica.","E","Há vedação ao compartilhamento de dado de saúde com fim econômico, e o consentimento genérico é nulo.","k32"],
["Conforme o Enunciado CD/ANPD nº 1/2023, basta indicar hipótese do art. 7º ou do art. 11 para tratar dados de crianças, sem outra análise.","E","É preciso que o melhor interesse seja observado e prevaleça, avaliado no caso concreto."]],
lgpd5:[
["Joana tem direito à revisão da decisão, por ter sido tomada unicamente com base em tratamento automatizado que afetou seu interesse de crédito.","C","Art. 20, caput.","k33"],
["Diante da recusa fundada em segredo comercial, a ANPD poderá realizar auditoria para verificar aspectos discriminatórios.","C","Art. 20, § 2º.","k33"],
["O banco pode negar a informação sobre as empresas com as quais compartilhou os dados, por não constar do rol de direitos do titular.","E","Consta do art. 18, VII.","k33"],
["A petição de Joana à ANPD é admissível em razão da prova de que os pedidos ao controlador não foram atendidos.","C","Art. 55-J, V, e art. 18, § 1º.","k33"],
["A reclamação apresentada pela titular ao banco pode ser usada por ele como fator negativo em futura análise de crédito.","E","Art. 21: dados do exercício regular de direitos não podem ser usados em prejuízo do titular."]],
lgpd6:[
["O fato de os dois ministérios integrarem a União não dispensa a indicação de finalidade específica para o compartilhamento.","C","LGPD, art. 26, e STF, ADI 6.649.","k34","a6649"],
["No pagamento do auxílio, a empresa pública sujeita-se ao regime do Poder Público; na venda de seguros, ao das empresas privadas.","C","Art. 24, caput e parágrafo único.","k34"],
["O repasse de dados à fundação privada é ilícito, porque a LGPD veda, sem exceção, a transferência de bases públicas a entidades privadas.","E","Há exceção para execução descentralizada de atividade pública, só para o fim específico (art. 26, § 1º, I).","k34"],
["Constatada a infração, a ANPD poderia aplicar multa simples ao ministério, limitada a 2% de sua dotação orçamentária.","E","Multas não se aplicam a órgãos públicos (art. 52, § 3º).","k34"],
["O tratamento de dados pelo Poder Público depende, em regra, do consentimento do cidadão, dispensado apenas em caso de urgência.","E","As bases usuais são política pública e obrigação legal."]],
lgpd7:[
["A retirada do trecho sobre direitos do titular compromete a validade da transferência apoiada nas cláusulas-padrão.","C","Exige-se adoção integral e sem alteração (Resolução 19/2024, art. 16).","k35"],
["O hospital pode recusar a entrega da íntegra das cláusulas ao paciente, por se tratar de contrato entre empresas.","E","Deve fornecê-la em 15 dias, observados os segredos comercial e industrial (art. 17).","k35"],
["O cadastro feito pelo paciente no site da clínica portuguesa caracteriza transferência internacional de dados.","E","É coleta internacional: não há agente exportador.","k35"],
["Além do mecanismo de transferência, o hospital precisa de hipótese legal do art. 11 para tratar os prontuários.","C","São requisitos somados. Prontuário contém dado sensível.","k35"],
["Normas corporativas globais podem amparar transferência entre empresas sem vínculo societário, desde que aprovadas pela ANPD.","E","Servem a empresas do mesmo grupo ou conglomerado."]],
lgpd9:[
["O prazo de três dias úteis para a rede comunicar o incidente à ANPD conta-se do conhecimento de que dados pessoais foram afetados.","C","Resolução 15/2024, art. 6º, § 1º.","k36"],
["Como foi a empresa de nuvem que percebeu a invasão, cabe a ela, na condição de operadora, comunicar o incidente aos titulares.","E","A obrigação é do controlador. A operadora cumpriu seu papel ao avisá-lo.","k36"],
["Quanto ao notebook, a rede agiu corretamente ao não comunicar o fato e ao não registrá-lo, dada a ausência de risco relevante.","E","A falta de comunicação pode ser correta. O registro é obrigatório, por no mínimo cinco anos.","k36"],
["A presença de senhas e o número de titulares são elementos que reforçam a obrigação de comunicar o incidente.","C","Dados de autenticação e larga escala são critérios do art. 5º da resolução, somados ao risco de fraude.","k36"],
["Segundo a LGPD, a comunicação do incidente deve ser feita no prazo de 72 horas.","E","A lei fala em prazo razoável. A resolução fixou três dias úteis. As 72 horas são da norma europeia."]],
lgpd10:[
["A infração da plataforma deve ser classificada como grave.","C","Pode afetar significativamente direitos e envolve larga escala, dado sensível, vantagem econômica e falta de base legal.","k37"],
["O aviso ignorado não pode ser considerado contra a empresa, por não ter natureza de sanção.","E","Não é sanção, mas seu descumprimento é circunstância agravante da multa.","k37"],
["A cessação voluntária, depois de instaurado o processo e antes da decisão de primeira instância, permite redução de 30% da multa.","C","Resolução 4/2023, art. 13, I, c.","k37"],
["A proibição total das atividades foi aplicada de modo regular, pois a multa constava da mesma decisão.","E","A LGPD exige que ao menos uma das sanções dos incisos II a VI já tenha sido imposta para o mesmo caso.","k37"],
["Se pagar a multa no prazo e recorrer, a empresa terá direito à redução de 25%.","E","O desconto exige renúncia expressa ao recurso. Pagar não impede recorrer, mas sem o benefício.","k37"]],
lgpd11:[
["O relatório de impacto deve ser elaborado pelo operador quando for ele quem executa materialmente o tratamento de risco.","E","É documentação do controlador, ainda que o operador ajude com informações."],
["Um tratamento pode ser irregular mesmo sem violação de regra específica, se não oferecer a segurança que o titular pode esperar.","C","Art. 44, caput: são hipóteses alternativas."],
["A LGPD entrou em vigor em etapas: as regras materiais antes, e as sanções administrativas depois.","C","Setembro de 2020 e agosto de 2021."],
["O programa de governança em privacidade pode limitar-se aos dados coletados diretamente pelo controlador.","E","Deve alcançar todos os dados sob seu controle, seja qual for o modo de coleta (art. 50, § 2º, I, b)."],
["A proteção desde a concepção exige que as medidas de segurança sejam observadas da fase de projeto do produto até sua execução.","C","Art. 46, § 2º."]],
anpd:[
["O nome indicado em 2026 depende de aprovação do Senado e, se nomeado, seguirá a regra de transição dos mandatos das agências reguladoras.","C","LGPD, art. 55-D, § 1º, e Lei 15.352, arts. 12 e 17.","k38"],
["O mandato do diretor em exercício desde 2024 foi encerrado com a transformação da ANPD em agência.","E","Os mandatos em curso foram mantidos até o fim original (Lei 15.352, art. 12).","k38"],
["O ministro pode reformar a decisão sancionadora, em razão da supervisão exercida pelo ministério ao qual a ANPD está vinculada.","E","A Lei 13.848 afasta tutela e subordinação. Vinculação não autoriza rever o mérito da decisão.","k38"],
["O texto aprovado pelo Conselho Nacional não obriga os agentes de tratamento, pois o órgão tem função consultiva.","C","Compete-lhe propor, sugerir e debater (art. 58-B). Norma obrigatória é da ANPD.","k38"],
["A ANPD poderia editar regulamento obrigatório sobre biometria sem consulta pública, se já houvesse estudo técnico do Conselho Nacional.","E","O art. 55-J, § 2º, exige consulta e audiência públicas e análise de impacto regulatório.","k38"]]
};
Object.assign(TEXTOS,{
k40:"Situação hipotética: O aplicativo Zumm, de empresa sediada na Coreia do Sul, permite criar vídeos curtos. Os termos de uso dizem que é para maiores de 18 anos, mas a interface tem personagens infantis, o cadastro pede só uma data e pesquisa interna mostra que 40% dos usuários têm entre 9 e 15 anos. Os vídeos começam sozinhos, há pontos por hora de uso e o botão de sair pergunta se o usuário quer mesmo \"abandonar os amigos\". A conta nasce pública e pode ser fechada em um submenu.",
k41:"Situação hipotética: Um site de apostas aceita como prova de idade a marcação da caixa \"tenho mais de 18 anos\". Já um jogo de quebra-cabeça para crianças exige foto do rosto e do documento de todos os usuários, guarda as imagens e usa a idade aferida para exibir anúncios. A loja de aplicativos enviou ao jogo o sinal de que certo usuário é adulto, mas a aferição do próprio jogo indicou 11 anos. O pai de outro usuário, de 7 anos, não respondeu ao pedido de autorização para instalar o jogo, que foi instalado assim mesmo.",
k42:"Situação hipotética: Os pais de Lara, de 8 anos, publicam diariamente vídeos da rotina da menina, com anúncios remunerados, sem autorização judicial. Em outra página, um usuário não identificado enviou à plataforma denúncia contra reportagem que relatava maus-tratos em uma escola. O sistema da plataforma detectou, em conversa pública, um adulto tentando convencer uma criança de 11 anos a enviar fotos íntimas. O jogo da mesma empresa vende caixas-surpresa e deixa a conversa por voz aberta a todos os usuários.",
k43:"Situação hipotética: A plataforma Orbe, com sede no exterior e escritório em São Paulo, tem 3 milhões de usuários no Brasil, dos quais 1,2 milhão são crianças e adolescentes. Ela não publicou relatório de transparência. Após processo regular, a ANPD aplicou multa com base no ECA Digital, determinou a suspensão das atividades e mandou depositar o valor no Fundo de Defesa de Direitos Difusos. A empresa alegou não ter faturamento no país.",
k44:"Situação hipotética: Uma delegada requisitou a um provedor de conexão, sem ordem judicial, o nome e o endereço de um cliente e a lista dos aplicativos que ele acessou nos últimos oito meses. Requereu também que os registros de conexão fossem preservados por prazo superior ao legal. O provedor reduz a velocidade de um serviço de vídeo concorrente do seu e, em situações de desastre, prioriza as chamadas de emergência.",
k45:"Situação hipotética: Na rede social Vértice, (1) um anúncio pago usa imagem falsa de uma médica para vender remédio inexistente; (2) uma publicação comum chama um vereador de corrupto; (3) um perfil falso se passa por um banco e já foi denunciado; e (4) em um grupo de mensagens entre quatro amigos, circula ofensa a um colega. A empresa sustenta que só responde se descumprir ordem judicial. A ANPD notificou a rede para apagar a publicação sobre o vereador.",
k46:"Situação hipotética: Às 10h, o advogado constituído por Beatriz notificou uma rede social sobre vídeo íntimo falso, criado por inteligência artificial, com o rosto dela. A rede respondeu às 15h que o conteúdo era montagem e, por isso, não seria íntimo. No mesmo dia, uma jornalista passou a receber milhares de mensagens de ódio, enviadas por contas coordenadas; a rede informou que aguardaria denúncia. Um aplicativo da empresa gera nudez a partir de fotos enviadas pelos usuários.",
k47:"Situação hipotética: Uma seguradora adquiriu sistema de inteligência artificial treinado com fotos e publicações de redes sociais, coletadas sem aviso. O sistema nega apólices de forma automática e recusa com mais frequência moradores de certos bairros, sem que a empresa saiba explicar o motivo. O contrato de adesão, para serviço prestado no Brasil, elege exclusivamente o foro de Londres.",
k48:"Situação hipotética: Após audiência de uma hora com três empresas, sem análise de impacto nem nota técnica, o diretor-presidente de uma agência editou sozinho resolução que exige equipamento fabricado por uma única companhia, sem demonstrar benefício. A norma mudou interpretação aplicada havia oito anos e entrou em vigor no dia seguinte. Um dos diretores, que deixou o cargo havia dois meses, foi contratado por essa companhia.",
k49:"Situação hipotética: Paulo, servidor de uma agência reguladora, presta consultoria aos sábados a empresa regulada, em tema sem relação com seus processos e sem que a agência tenha sofrido prejuízo. Sua chefe ordenou, por escrito, que ele apagasse documento de um processo para proteger um amigo dela. A Comissão de Ética, ao apurar a consultoria, decidiu suspendê-lo por quinze dias."
});
const L7={
eca1:[
["O aplicativo Zumm está sujeito ao ECA Digital, apesar da sede no exterior e da restrição de idade nos termos de uso.","C","O acesso por crianças e adolescentes é provável, e a lei independe da localização do fornecedor.","k40"],
["A concessão de pontos por hora de uso e o início automático dos vídeos são mecanismos de incentivo ao uso excessivo.","C","Decreto 12.880, art. 9º, parágrafo único, II e III.","k40"],
["A pergunta exibida no botão de sair é mera personalização da interface, sem relevância jurídica.","E","É pressão emocional que dificulta a interrupção do uso: prática manipulativa (Decreto, art. 10).","k40"],
["A oferta de opção para tornar a conta privada atende ao dever de proteção por padrão.","E","O padrão deve ser o mais protetivo. A opção escondida inverte o ônus.","k40"],
["O dever de prevenir riscos esgota-se na fase de concepção do produto, cabendo depois à família o acompanhamento do uso.","E","A lei fala em medidas desde a concepção e ao longo da operação (art. 6º)."]],
eca2:[
["O site de apostas descumpre a lei, pois a autodeclaração é vedada para acesso a serviço proibido a menores de 18 anos.","C","Art. 9º, § 1º, e Decreto, art. 15.","k41"],
["A coleta das imagens pelo jogo de quebra-cabeça é proporcional, pois quanto mais dados, maior a segurança da criança.","E","Falta proporcionalidade ao risco e minimização, e a imagem do documento não pode ser armazenada.","k41"],
["Diante da divergência entre o sinal da loja e a aferição do jogo, este deve tratar o usuário como criança.","C","Prevalece a medida mais protetiva (Decreto, art. 25, § 4º).","k41"],
["A instalação do jogo após o silêncio do pai foi regular, pois a ausência de resposta em prazo razoável equivale a autorização.","E","É vedado presumir a autorização (Lei, art. 12, § 2º).","k41"],
["O uso da idade aferida para exibir anúncios é lícito, por se tratar de dado não sensível.","E","O dado só pode servir à aferição. A natureza do dado não altera a vedação (art. 13).","k41"]],
eca3:[
["A plataforma deve exigir autorização judicial para manter a monetização dos vídeos da rotina de Lara e retirá-los se ela não existir.","C","Decreto 12.880, art. 34, com o art. 149 do ECA.","k42"],
["A denúncia contra a reportagem obriga a plataforma à retirada imediata, por envolver violência contra crianças.","E","Dois obstáculos: conteúdo jornalístico está excluído, e a denúncia anônima é vedada nesse canal.","k42"],
["Detectada a tentativa de aliciamento, a plataforma deve remover o conteúdo e comunicá-lo às autoridades, sem aguardar notificação da vítima.","C","Lei 15.211, art. 27, e Decreto, arts. 36 a 39.","k42"],
["A venda das caixas-surpresa seria lícita se o jogo informasse a probabilidade de cada prêmio.","E","A vedação em jogo de acesso provável por esse público não é afastada por aviso.","k42"],
["A conversa por voz aberta a todos contraria a exigência de que a interação seja limitada por padrão.","C","Art. 21, parágrafo único.","k42"]],
eca4:[
["A Orbe estava obrigada a publicar relatório semestral de transparência.","C","Tem mais de um milhão de usuários crianças e adolescentes (art. 31).","k43"],
["A suspensão das atividades determinada pela ANPD é inválida, por ser competência do Poder Judiciário no regime do ECA Digital.","C","Art. 35, § 5º.","k43"],
["A destinação da multa ao Fundo de Defesa de Direitos Difusos está correta, por se tratar de sanção aplicada pela ANPD.","E","Multas do ECA Digital vão ao Fundo Nacional para a Criança e o Adolescente.","k43"],
["A falta de faturamento no país impede a aplicação de multa, restando à ANPD a advertência.","E","A lei prevê, nesse caso, multa de R$ 10 a R$ 1.000 por usuário cadastrado, observado o teto.","k43"],
["O escritório em São Paulo pode responder solidariamente pelo pagamento da multa.","C","Art. 35, § 2º.","k43"]],
mci1:[
["A delegada pode obter o nome e o endereço do cliente sem ordem judicial, se tiver competência legal para requisitá-los.","C","São dados cadastrais (Marco Civil, art. 10, § 3º).","k44"],
["O provedor de conexão deve entregar a lista dos aplicativos acessados, desde que apresentada ordem judicial.","E","Ele é proibido de guardar esses registros (art. 14). Não deveria tê-los.","k44"],
["O pedido de preservação por prazo maior pode ser feito pela autoridade policial, que terá sessenta dias para requerer a autorização judicial de acesso.","C","Art. 13, §§ 2º e 3º.","k44"],
["A redução de velocidade do serviço concorrente é admitida como prática de gerenciamento de rede, se informada ao usuário.","E","É discriminação por serviço, sem requisito técnico indispensável. Informar não a torna lícita.","k44"],
["A priorização das chamadas de emergência fere a neutralidade, que não admite exceções.","E","É uma das duas exceções do art. 9º, § 1º.","k44"]],
mci2:[
["Quanto ao anúncio pago, a responsabilidade da rede é presumida, e o ônus de demonstrar atuação diligente é dela.","C","Decreto 8.771, art. 16-L.","k45"],
["No caso da publicação sobre o vereador, a responsabilização da rede depende do descumprimento de ordem judicial específica.","C","Crimes e ilícitos contra a honra seguem o art. 19 (art. 16-J, I).","k45"],
["Quanto ao perfil falso já denunciado, aplica-se o mesmo regime da ofensa à honra.","E","Conta denunciada como falsa segue o regime de notificação extrajudicial.","k45"],
["As mensagens trocadas entre os quatro amigos sujeitam a rede ao dever de monitorar e remover o conteúdo após notificação de terceiro.","E","São comunicações interpessoais, protegidas pelo sigilo. Mantém-se a exigência de ordem judicial.","k45"],
["A notificação expedida pela ANPD é incompatível com o decreto, que veda à autoridade notificar provedor para moderar conteúdo isolado.","C","Art. 16-I, parágrafo único.","k45"]],
mci3:[
["A rede descumpriu o prazo, que terminava às 12h do mesmo dia.","C","Conteúdo íntimo: duas horas, contadas da notificação (art. 7º, § 1º).","k46"],
["O fato de o vídeo ser montagem feita por inteligência artificial afasta o enquadramento como conteúdo íntimo.","E","O art. 3º, I, inclui o conteúdo produzido ou manipulado por IA.","k46"],
["O advogado de Beatriz tem legitimidade para notificar a rede.","C","Art. 7º, § 3º, I.","k46"],
["Quanto à jornalista, a rede agiu corretamente ao aguardar denúncia, pois a intervenção espontânea configuraria censura.","E","No ataque coordenado, o dever é de agir de ofício, com prioridade para profissionais expostas (art. 8º).","k46"],
["A geração de nudez de terceiros pelo aplicativo é permitida, se o usuário assumir a responsabilidade nos termos de uso.","E","O art. 9º veda ao provedor gerar conteúdo íntimo de terceiro, e o art. 10 impõe bloqueio de pedidos.","k46"]],
dig2:[
["A coleta das fotos para treinar o sistema é livre, porque os próprios usuários as tornaram públicas.","E","A publicidade dispensa, no máximo, o consentimento. Princípios, finalidade e direitos continuam valendo.","k47"],
["A recusa mais frequente de moradores de certos bairros pode revelar discriminação indireta, ainda que o sistema não use dado de raça ou renda.","C","O bairro pode funcionar como substituto dessas características.","k47"],
["A cláusula que elege exclusivamente o foro de Londres é nula.","C","Marco Civil, art. 8º, parágrafo único, II.","k47"],
["Por não compreender o funcionamento do sistema, a seguradora fica dispensada de prestar informações sobre os critérios da decisão.","E","Quem usa o sistema responde por ele. O limite legal é o segredo comercial e industrial, e não o desconhecimento.","k47"],
["A liberdade de expressão é fundamento, e a proteção de dados pessoais é princípio da disciplina do uso da internet no Brasil.","C","Marco Civil, arts. 2º e 3º."]],
reg1:[
["Uma empresa que economiza em segurança e transfere aos titulares o prejuízo dos vazamentos gera externalidade negativa.","C","O custo recai sobre terceiros e não aparece no preço."],
["O valor de uma rede social cresce com o número de usuários, o que tende a reduzir as barreiras à entrada de concorrentes.","E","O efeito de rede eleva a barreira: o novo entrante oferece pouco valor no início."],
["O segurado que relaxa os cuidados depois de contratar o seguro ilustra o perigo moral.","C","É mudança de comportamento posterior ao contrato."],
["Um parque estatal lotado, com cobrança de ingresso, é bem público em sentido econômico, por pertencer ao Estado.","E","É rival, pela lotação, e excludente, pelo ingresso. O critério não é a propriedade."],
["A captura do regulador pressupõe a prática de corrupção.","E","Pode ocorrer por dependência de informação, convivência e pressão de grupos organizados, sem ilícito."]],
reg2:[
["A resolução é inválida, entre outros motivos, porque a decisão regulatória tem caráter colegiado e exige maioria absoluta dos membros.","C","Lei 13.848, art. 7º.","k48"],
["A reunião com as três empresas supre a consulta pública, por ter permitido a participação dos interessados.","E","A consulta é aberta a qualquer interessado, por escrito, em regra por no mínimo 45 dias.","k48"],
["Sem análise de impacto, a agência deveria ter disponibilizado ao menos nota técnica com o fundamento da proposta.","C","Art. 6º, § 5º.","k48"],
["A contratação do ex-diretor é lícita, pois a quarentena se restringe a cargos na própria administração pública.","E","Por seis meses, ele não pode atuar no setor regulado (Lei 9.986, art. 8º).","k48"],
["O dirigente de agência reguladora perde o mandato em caso de condenação em processo administrativo disciplinar.","C","Lei 9.986, art. 9º, que traz também renúncia, condenação judicial definitiva e violação de vedações."]],
reg3:[
["A mudança repentina da interpretação aplicada havia oito anos exigia avaliar a necessidade de regime de transição.","C","LINDB, art. 23.","k48"],
["A exigência de equipamento de fabricante único, sem demonstração de benefício, pode caracterizar abuso do poder regulatório.","C","Lei 13.874, art. 4º: reserva de mercado e especificação técnica desnecessária.","k48"],
["Se a norma for invalidada, a decisão deverá indicar suas consequências jurídicas e administrativas.","C","LINDB, art. 21.","k48"],
["A análise de impacto regulatório é realizada depois da vigência da norma, para verificar se os objetivos foram alcançados.","E","Essa é a avaliação de resultado regulatório. A análise de impacto é prévia."],
["Pela teoria da regulação responsiva, a ausência de sanção severa disponível favorece a cooperação dos regulados.","E","A possibilidade real de sanção grave, no topo da pirâmide, é o que sustenta a cooperação na base."]],
reg4:[
["A concentração das funções normativa, fiscalizatória e sancionadora em uma agência não afasta o controle judicial de seus atos.","C","Nenhuma lesão ou ameaça a direito é excluída da apreciação do Judiciário."],
["A Constituição prevê expressamente a criação de órgão regulador para proteção de dados pessoais.","E","Ela menciona órgão regulador para telecomunicações e petróleo. Quanto a dados, atribui à União organizar e fiscalizar."],
["A regulação por incentivos distingue-se da de comando e controle por induzir condutas, em vez de apenas impor regra e sanção.","C","Usa prêmio, informação ou vantagem para orientar o comportamento."],
["O uso de sistema automatizado para priorizar fiscalizações é incompatível com o princípio da impessoalidade.","E","Pode até favorecê-la, se houver critérios auditáveis, controle de viés e supervisão humana."],
["A retirada de tema da agenda regulatória, por mudança de contexto, deve ser motivada e divulgada.","C","A agenda é instrumento de previsibilidade e transparência."]],
eti:[
["A consultoria de Paulo configura conflito de interesses, ainda que não haja prejuízo nem relação com seus processos.","C","Lei 12.813, art. 5º, VII, e art. 4º, § 2º: independe de lesão.","k49"],
["Por ter sido dada por escrito, a ordem da chefe deve ser cumprida, e a responsabilidade será exclusiva dela.","E","Ordem manifestamente ilegal não se cumpre (Lei 8.112, art. 116, IV).","k49"],
["A suspensão aplicada pela Comissão de Ética é inválida, pois a única pena de sua competência é a censura.","C","Decreto 1.171, XXII.","k49"],
["Se Paulo estivesse em licença, a prestação do mesmo serviço à empresa regulada seria permitida.","E","As hipóteses do art. 5º valem mesmo em gozo de licença ou afastamento.","k49"],
["Diante da ordem recebida, Paulo deve representar a autoridade diversa, dada a suspeita de envolvimento da chefe.","C","Lei 8.112, art. 116, VI.","k49"]]
};
for(const L of[L6,L7])for(const t in L)for(const[q,g,c,x,j]of L[t])Q[t].push([q,g,c,x||0,j?"d:"+j:"d"]);
