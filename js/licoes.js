/* Conteúdo do Rising.
   Para acrescentar uma lição, copie um bloco L({...}) e troque o id.
   No quiz, a PRIMEIRA opção é sempre a correta: o aplicativo embaralha ao mostrar. */

const TRILHAS = [
  { id: 'el', nome: 'Eloquência', resumo: 'Clareza, pausas, ritmo e improviso.',
    ler: 'Reinaldo Polito, "Como falar corretamente e sem inibições"; Chris Anderson, "TED Talks: o guia oficial do TED para falar em público".' },
  { id: 'ch', nome: 'Chefia', resumo: 'Pedir, discordar, receber crítica e dizer não.',
    ler: 'Douglas Stone, Bruce Patton e Sheila Heen, "Conversas difíceis".' },
  { id: 'au', nome: 'Autoridades', resumo: 'Governador, presidenta de conselho, desembargador.',
    ler: 'Manual de Redação da Presidência da República, capítulo sobre pronomes de tratamento. Confirme sempre com o cerimonial do órgão.' },
  { id: 're', nome: 'Reuniões', resumo: 'Entrar na conversa, defender ideias e fechar encaminhamentos.',
    ler: 'Kerry Patterson e outros, "Conversas cruciais".' },
  { id: 'pa', nome: 'Projetos e palestras', resumo: 'Estrutura, abertura, história e perguntas difíceis.',
    ler: 'Barbara Minto, "O princípio da pirâmide"; Nancy Duarte, "Ressonância".' },
  { id: 'ne', nome: 'Negociação', resumo: 'Interesses, alternativas, concessões e impasse.',
    ler: 'Roger Fisher, William Ury e Bruce Patton, "Como chegar ao sim".' },
  { id: 'co', nome: 'Minhas competências', resumo: 'Resultados sem arrogância, networking e entrevista.',
    ler: 'Robert Cialdini, "As armas da persuasão"; Dale Carnegie, "Como fazer amigos e influenciar pessoas".' },
  { id: 'or', nome: 'Prova oral', resumo: 'Defensoria, Magistratura e Ministério Público.',
    ler: 'O edital do seu concurso, a Resolução CNJ 75/2009 (Magistratura) e a Resolução CNMP 14/2006 (Ministério Público), nas versões vigentes.' }
];

const LICOES = [];
const L = o => LICOES.push(o);

/* ---------- Eloquência ---------- */
L({ id: 'el1', t: 'el', nome: 'Apresente-se em 60 segundos', seg: 60,
  tec: 'Uma boa apresentação responde a três perguntas, nesta ordem: o que você faz hoje, o que já entregou e o que o traz aqui. Presente, prova, propósito. Quem começa pela infância ou pela lista de cursos perde o ouvinte antes de chegar ao que interessa.',
  fraco: 'Bom, meu nome é Carlos, eu me formei em 2012, aí fiz uma pós, depois trabalhei em alguns lugares, né, e hoje estou no serviço público.',
  forte: 'Sou Carlos, advogado e servidor da área de contratações. No último ano, organizei o fluxo que reduziu nosso retrabalho nos processos. Estou aqui porque quero levar esse método para os projetos da casa.',
  porque: 'A segunda versão dá um motivo para continuar ouvindo: mostra função, resultado e intenção.',
  treino: 'Apresente-se como se estivesse diante de alguém importante que ainda não conhece você. Este é o seu ponto de partida: não ensaie.',
  missao: 'Escreva sua frase de propósito ("estou aqui porque...") e diga-a em voz alta três vezes.',
  quiz: ['Em um evento, perguntam: "E você, o que faz?". Qual é a melhor abertura?', ['O que faço hoje e um resultado concreto', 'Minha formação acadêmica em ordem cronológica', 'O nome do meu cargo, e espero a próxima pergunta'], 'O cargo sozinho encerra a conversa, e a cronologia cansa. Função com resultado abre espaço para uma pergunta.'],
  carta: ['Quais são os três passos de uma apresentação pessoal?', 'Presente (o que faço), prova (o que entreguei) e propósito (o que me traz aqui).'] });

L({ id: 'el2', t: 'el', nome: 'Comece pela conclusão', seg: 60,
  tec: 'Diga primeiro a resposta, depois os motivos. O ouvinte ocupado quer saber aonde você vai chegar. Com a conclusão na frente, cada argumento seguinte ganha sentido. Sem ela, tudo parece rodeio. Modelo: "Minha recomendação é X, por dois motivos".',
  fraco: 'A gente analisou as propostas, conversou com o setor técnico, teve uma dúvida sobre o prazo, e depois de ver tudo isso acho que talvez a segunda seja melhor.',
  forte: 'Recomendo a segunda proposta, por dois motivos: cumpre o prazo e atende a todos os requisitos técnicos. Posso detalhar a comparação.',
  porque: 'Em uma frase, o ouvinte já sabe a decisão. O detalhe virou oferta, e não obstáculo.',
  treino: 'Escolha uma decisão recente do trabalho e defenda-a. Sua primeira frase precisa ser a conclusão.',
  missao: 'Na próxima mensagem de trabalho, coloque o pedido ou a conclusão na primeira linha.',
  quiz: ['O chefe pergunta: "O processo sai esta semana?". Como começar?', ['"Sai na sexta, se o parecer chegar até quarta."', '"Então, o processo chegou aqui na segunda-feira..."', '"Estamos fazendo o possível para que saia."'], 'A primeira opção responde e já informa a condição. As outras obrigam a pessoa a perguntar de novo.'],
  carta: ['Onde fica a conclusão em uma fala profissional?', 'Na primeira frase. Os motivos vêm depois.'] });

L({ id: 'el3', t: 'el', nome: 'Troque vícios por pausas', seg: 60,
  tec: '"Né", "tipo", "então" e "é..." aparecem quando a boca anda mais rápido que a ideia. Não tente proibir a palavra: substitua-a por silêncio. Uma pausa de um segundo parece longa para quem fala e natural para quem ouve. Ela também transmite domínio.',
  fraco: 'Então, é... o projeto, né, ele tem assim três fases, tipo, a primeira é o diagnóstico, né?',
  forte: 'O projeto tem três fases. (pausa) A primeira é o diagnóstico.',
  porque: 'O silêncio faz o papel de pontuação e dá ao ouvinte tempo para guardar a ideia.',
  treino: 'Explique como funciona o seu setor para alguém de fora. Toda vez que sentir vontade de dizer "né" ou "então", feche a boca e respire.',
  missao: 'Escolha um único vício e conte quantas vezes ele aparece na próxima conversa.',
  quiz: ['Você perdeu o fio no meio da fala. O que fazer?', ['Pausar, respirar e retomar pela última ideia clara', 'Continuar falando até a ideia voltar', 'Pedir desculpas e explicar que está nervoso'], 'A pausa quase não é notada. Preencher o vazio ou anunciar o nervosismo chama atenção para o tropeço.'],
  carta: ['O que colocar no lugar de "né", "tipo" e "então"?', 'Silêncio: uma pausa de cerca de um segundo.'] });

L({ id: 'el4', t: 'el', nome: 'Refaça o primeiro dia', seg: 60,
  tec: 'Repetir o mesmo exercício depois de aprender é a forma mais honesta de medir progresso. Use agora as três ferramentas juntas: presente, prova e propósito na estrutura; a conclusão na frente; e pausas no lugar dos vícios.',
  fraco: 'Começar do mesmo jeito de sempre e só falar mais rápido.',
  forte: 'Escolher uma única melhoria, executá-la bem e comparar as duas gravações.',
  porque: 'Quem tenta corrigir tudo de uma vez não corrige nada. Um ajuste por tentativa fixa o hábito.',
  treino: 'Apresente-se de novo em 60 segundos. Depois, compare as notas com as do primeiro treino no Diário.',
  missao: 'Ouça sua gravação do primeiro dia, se tiver feito uma, e anote a diferença mais clara.',
  quiz: ['Qual é a melhor meta para a segunda tentativa de um treino?', ['Melhorar um ponto específico', 'Corrigir todos os erros de uma vez', 'Decorar o texto palavra por palavra'], 'Um ponto por vez permite perceber a mudança. Texto decorado desmonta na primeira interrupção.'],
  carta: ['Como evoluir entre uma tentativa e outra?', 'Escolher uma única melhoria e comparar o resultado.'] });

/* ---------- Chefia ---------- */
L({ id: 'ch1', t: 'ch', nome: 'Leve o problema com solução', seg: 60,
  tec: 'Um chefe recebe problemas o dia inteiro. Destaca-se quem traz quatro coisas: o fato, o impacto, uma recomendação e o que precisa dele. Você não tira a decisão das mãos da chefia, só a deixa pronta para ser tomada.',
  fraco: 'Chefe, deu problema no evento. O auditório não vai estar disponível. O que a gente faz?',
  forte: 'O auditório ficou indisponível na sexta, e temos 80 inscritos. Recomendo usar a sala do segundo andar, que já está livre. Preciso do seu "de acordo" até as 15h para avisar a todos.',
  porque: 'A chefia só precisa dizer sim ou não. O prazo tem motivo e não soa como cobrança.',
  treino: 'Pense em um problema atual do trabalho e leve-o à chefia: fato, impacto, recomendação e pedido.',
  missao: 'Transforme uma pendência de hoje em uma mensagem de quatro linhas com essa estrutura.',
  quiz: ['Você ainda não sabe a solução. O que levar à chefia?', ['O fato, o impacto e duas opções para decidir', 'Só o problema, para não errar', 'Nada, até descobrir a solução ideal'], 'Esperar pode agravar o problema. Duas opções já ajudam, mesmo sem certeza sobre a melhor.'],
  carta: ['O que levar ao chefe junto com um problema?', 'Fato, impacto, recomendação e o que preciso dele.'] });

L({ id: 'ch2', t: 'ch', nome: 'Discorde com respeito', seg: 75,
  tec: 'Discordar funciona melhor em três movimentos: reconheça o objetivo que vocês têm em comum, aponte o risco concreto e ofereça uma alternativa. Discorde da solução, nunca da pessoa. Sempre que puder, faça isso em particular e antes da decisão.',
  fraco: 'Não concordo. Isso não vai dar certo, já tentaram antes.',
  forte: 'Entendo que a prioridade é cumprir o prazo. Minha preocupação é que, sem a pesquisa de preços, o processo volte e atrase mais. Posso concluir a pesquisa até amanhã e mantemos a data. O que acha?',
  porque: 'A conversa continua sobre o objetivo da chefia. A discordância aparece como proteção, não como oposição.',
  treino: 'Sua chefia quer pular uma etapa importante para ganhar tempo. Discorde usando objetivo, risco e alternativa.',
  missao: 'Em uma conversa de hoje, diga "minha preocupação é..." em vez de "não concordo".',
  quiz: ['A chefia ouviu sua discordância e manteve a decisão, que é legal. E agora?', ['Executar bem e registrar os riscos, se forem relevantes', 'Insistir na próxima reunião, diante de todos', 'Cumprir sem empenho, para provar que tinha razão'], 'Você contribuiu, e a decisão foi tomada. Se a ordem fosse manifestamente ilegal, a resposta seria outra: não há dever de cumpri-la.'],
  carta: ['Quais são os três movimentos para discordar?', 'Objetivo em comum, risco concreto e alternativa.'] });

L({ id: 'ch3', t: 'ch', nome: 'Receba críticas sem se defender', seg: 60,
  tec: 'A primeira reação a uma crítica costuma ser explicar. Troque a explicação por uma pergunta: "pode me dar um exemplo?". Depois, resuma o que entendeu e diga o que vai mudar. Se a crítica for injusta, o exemplo mostrará isso melhor do que a sua defesa.',
  fraco: 'Mas é que ninguém me avisou do prazo, e eu estava com outros três processos.',
  forte: 'Obrigado por dizer. Qual trecho ficou confuso? (ouve) Entendi: faltou a conclusão no início. Mando a versão corrigida hoje.',
  porque: 'A resposta transforma uma avaliação vaga em tarefa concreta e encerra o assunto com uma ação.',
  treino: 'A chefia disse: "Seu relatório ficou confuso". Responda com calma, perguntando, resumindo e propondo.',
  missao: 'Peça a alguém de confiança um único ponto que você poderia melhorar. Apenas agradeça.',
  quiz: ['A crítica é vaga: "Você precisa ser mais proativo". Qual é a melhor resposta?', ['"Pode me dar uma situação em que esperava outra atitude?"', '"Eu sou proativo, só que não aparece."', '"Pode deixar, vou melhorar."'], 'Sem um exemplo, você não sabe o que mudar. Prometer melhorar sem entender só adia o problema.'],
  carta: ['Qual é a primeira reação útil a uma crítica?', 'Pedir um exemplo concreto.'] });

L({ id: 'ch4', t: 'ch', nome: 'Peça e diga não', seg: 60,
  tec: 'Pedido bom é específico, tem motivo e é fácil de aceitar. Um "não" bom protege a prioridade e deixa a escolha com a chefia: "consigo fazer, mas algo precisa sair da frente". Você mostra o custo em vez de recusar a pessoa.',
  fraco: 'Não dá, estou cheio de coisa.',
  forte: 'Consigo assumir isso. Hoje estou no relatório, que vence amanhã. Prefere que eu pare o relatório ou comece a tarefa nova na quinta?',
  porque: 'O limite ficou claro, sem confronto, e a prioridade voltou para quem decide.',
  treino: 'Você recebeu uma terceira tarefa urgente no mesmo dia. Responda mostrando o custo e oferecendo escolha.',
  missao: 'Faça um pedido pequeno hoje, com motivo e prazo.',
  quiz: ['Qual pedido tem mais chance de ser aceito?', ['"Posso fazer o curso de 10 a 12? Deixo a pauta pronta antes."', '"Queria ver a possibilidade de um curso um dia desses."', '"Todo mundo faz curso, só eu que não."'], 'A primeira opção é específica e já resolve a preocupação de quem autoriza.'],
  carta: ['Como dizer não à chefia sem confronto?', 'Mostrar o que sairia da frente e deixar que ela escolha a prioridade.'] });

/* ---------- Autoridades ---------- */
L({ id: 'au1', t: 'au', nome: 'Trinta segundos com uma autoridade', seg: 30,
  tec: 'No corredor ou depois de um evento, você terá meio minuto. Use: cumprimento com tratamento, quem você é, uma frase de valor e um próximo passo pequeno. Termine antes que a pessoa precise encerrar. Sair bem vale tanto quanto chegar bem.',
  fraco: 'Governador, desculpa incomodar, sei que o senhor é muito ocupado, mas eu tinha umas ideias que queria muito explicar...',
  forte: 'Bom dia, governador. Sou Carlos, servidor da área de capacitação. Temos um projeto que forma servidores do interior sem custo de deslocamento. Posso enviar uma página à sua assessoria?',
  porque: 'Sem desculpas e sem rodeio. O pedido é tão pequeno que é fácil dizer sim.',
  treino: 'Você encontrou o governador na saída de uma solenidade. Você tem 30 segundos.',
  missao: 'Escreva sua frase de valor em até 20 palavras e guarde no celular.',
  quiz: ['Qual é o melhor pedido em um encontro rápido?', ['Permissão para enviar uma página à assessoria', 'Uma reunião de uma hora nesta semana', 'Que a pessoa decida sobre o projeto ali mesmo'], 'Encontro rápido serve para abrir a porta. A decisão vem depois, pelo canal certo.'],
  carta: ['Qual é a estrutura dos 30 segundos?', 'Cumprimento com tratamento, quem sou, frase de valor e um próximo passo pequeno.'] });

L({ id: 'au2', t: 'au', nome: 'Use o tratamento certo', seg: 45,
  tec: 'Na fala, "senhor" e "senhora" com o cargo resolvem quase tudo: "senhora presidenta", "senhor governador". Em solenidades e documentos há regras próprias, que variam conforme o órgão. Consulte o cerimonial. E repare como a própria pessoa prefere ser chamada.',
  fraco: 'Vossa Excelência, a senhora, você poderia, se não for incômodo, dar uma olhada?',
  forte: 'Senhora presidenta, trago um ponto que depende do conselho. A senhora prefere que eu apresente agora ou ao final da pauta?',
  porque: 'O tratamento é um só, do começo ao fim, e a pergunta respeita o tempo de quem preside.',
  treino: 'Peça à presidenta do conselho a inclusão de um tema na pauta da próxima sessão.',
  missao: 'Descubra como se trata formalmente a autoridade com quem você mais lida.',
  quiz: ['Você tem dúvida sobre o tratamento em uma solenidade. O que fazer?', ['Confirmar antes com o cerimonial do órgão', 'Usar o mais pomposo, por segurança', 'Evitar qualquer tratamento'], 'O exagero também é erro. O cerimonial responde em um minuto.'],
  carta: ['Na dúvida sobre tratamento em fala comum, o que usar?', '"Senhor" ou "senhora" com o cargo, do começo ao fim.'] });

L({ id: 'au3', t: 'au', nome: 'Seja respeitoso, não submisso', seg: 60,
  tec: 'O respeito está no tratamento e na escuta. A submissão aparece nas desculpas sem motivo, nos diminutivos e nas frases que se anulam: "é só uma ideiazinha", "posso estar errado, mas...". Corte-as. Fale em ritmo normal e sustente a última palavra da frase.',
  fraco: 'Desculpa, é só uma coisinha rápida, talvez nem seja importante...',
  forte: 'Doutora, tenho um ponto sobre o prazo. Leva um minuto.',
  porque: 'A segunda versão é educada e curta. Ela trata o assunto como digno de atenção, e o ouvinte acompanha.',
  treino: 'Leve um ponto importante a uma autoridade sem usar "desculpa", "só", "talvez" nem diminutivos.',
  missao: 'Releia a última mensagem que enviou a um superior e corte os pedidos de desculpa desnecessários.',
  quiz: ['Qual frase une respeito e firmeza?', ['"Senhor secretário, recomendo adiar. O motivo é jurídico."', '"O senhor que sabe, mas eu acho que talvez fosse bom adiar."', '"Tem que adiar, não tem discussão."'], 'A recomendação é clara, o tratamento é correto e o motivo vem junto.'],
  carta: ['O que cortar para não soar submisso?', 'Desculpas sem motivo, diminutivos e frases que se anulam.'] });

L({ id: 'au4', t: 'au', nome: 'Responda o que não sabe', seg: 45,
  tec: 'Autoridades fazem perguntas diretas. Se não souber, diga em três partes: o que você sabe, o que falta confirmar e quando responderá. Inventar um número pode custar a sua credibilidade por anos. Um "confirmo até as 16h", cumprido, aumenta a confiança.',
  fraco: 'Acho que é mais ou menos uns 200 mil, por aí.',
  forte: 'O valor aprovado está no processo, e não quero citar de memória. Confirmo com a área financeira e envio à sua assessoria até as 16h.',
  porque: 'A resposta mostra cuidado e assume um compromisso com hora marcada.',
  treino: 'O governador pergunta quantas pessoas o projeto já atendeu, e você não tem o número. Responda.',
  missao: 'Quando não souber algo hoje, diga quando vai responder e cumpra.',
  quiz: ['Depois de prometer uma resposta até as 16h, o dado atrasou. O que fazer?', ['Avisar antes das 16h e dar nova previsão', 'Esperar o dado e mandar quando chegar', 'Mandar uma estimativa sem avisar que é estimativa'], 'O combinado era o horário. Avisar antes preserva a confiança mesmo sem o dado.'],
  carta: ['Como responder quando não sei?', 'O que sei, o que falta confirmar e quando respondo.'] });

/* ---------- Reuniões ---------- */
L({ id: 're1', t: 're', nome: 'Entre na conversa cedo', seg: 45,
  tec: 'Quanto mais você espera para falar, mais difícil fica. Planeje uma contribuição curta para os primeiros dez minutos: uma pergunta, um dado ou um apoio com acréscimo. Depois da primeira fala, as outras custam menos.',
  fraco: 'Passar a reunião inteira em silêncio e comentar no corredor depois.',
  forte: 'Antes de seguirmos, uma pergunta: o prazo de março já considera a publicação do edital?',
  porque: 'Uma pergunta objetiva mostra preparo, ajuda o grupo e não exige discurso.',
  treino: 'A reunião discute um novo projeto. Faça sua primeira intervenção: uma pergunta útil ou um dado.',
  missao: 'Leve uma pergunta pronta para a próxima reunião e faça-a no início.',
  quiz: ['Alguém já disse o que você ia dizer. O que fazer?', ['Apoiar e acrescentar um ponto novo', 'Repetir a ideia com outras palavras', 'Ficar calado até o fim'], '"Concordo com a Ana e acrescento o prazo" dá crédito e ainda soma.'],
  carta: ['Quando fazer a primeira fala em uma reunião?', 'Nos primeiros dez minutos, com uma contribuição curta.'] });

L({ id: 're2', t: 're', nome: 'Defenda uma ideia', seg: 75,
  tec: 'Use a sequência ponto, razão, exemplo, ponto. Afirme, explique por que, mostre um caso e repita a afirmação. Cabe em um minuto e resiste à pressão. Um argumento forte vale mais do que cinco fracos, porque o ouvinte ataca sempre o mais fraco.',
  fraco: 'Acho legal por vários motivos: é moderno, outros órgãos fazem, o pessoal gosta, é mais rápido...',
  forte: 'Proponho inscrições só pelo sistema. O motivo é o controle: hoje conferimos listas à mão. No último curso, isso tomou dois dias. Com o sistema, a lista sai pronta.',
  porque: 'Há uma razão e uma prova. Quem discordar precisará responder a algo concreto.',
  treino: 'Defenda uma melhoria para o seu setor com ponto, razão, exemplo e ponto.',
  missao: 'Escreva uma ideia sua nesse formato, em quatro frases.',
  quiz: ['Você tem cinco argumentos, e dois são fortes. Quantos usar?', ['Os dois fortes', 'Os cinco, para impressionar', 'Um forte e os três fracos'], 'Argumentos fracos viram alvo e diluem os bons.'],
  carta: ['Qual é a sequência para defender uma ideia em um minuto?', 'Ponto, razão, exemplo, ponto.'] });

L({ id: 're3', t: 're', nome: 'Lide com interrupções', seg: 45,
  tec: 'Na primeira interrupção, mantenha o tom e retome: "concluo em uma frase". Se ela se repetir, use o nome da pessoa e combine a vez: "Marcos, termino este ponto e passo a palavra a você". Baixar o ritmo funciona melhor do que subir o volume.',
  fraco: 'Você pode me deixar falar? Toda vez é isso!',
  forte: 'Marcos, concluo em uma frase e quero ouvir você. O risco está no prazo, não no valor. Agora, sim.',
  porque: 'A palavra foi retomada sem briga, e a promessa de ouvir o outro foi cumprida.',
  treino: 'Você está expondo um risco e é interrompido duas vezes. Retome a palavra com calma.',
  missao: 'Decore a frase "concluo em uma frase" e use-a quando precisar.',
  quiz: ['Interromperam uma colega que tinha um bom ponto. Como ajudar?', ['"Gostaria de ouvir a conclusão da Ana."', 'Completar a ideia por ela', 'Comentar com ela depois'], 'Devolver a palavra ajuda sem tomar o lugar da pessoa e constrói alianças.'],
  carta: ['O que dizer na primeira interrupção?', '"Concluo em uma frase", sem mudar o tom.'] });

L({ id: 're4', t: 're', nome: 'Feche com encaminhamentos', seg: 45,
  tec: 'Reunião sem encaminhamento precisa ser repetida. Nos últimos cinco minutos, resuma em voz alta: o que foi decidido, quem faz e até quando. Quem faz esse resumo ganha influência, mesmo sem ter o cargo mais alto da sala.',
  fraco: 'Então é isso, gente, vamos vendo.',
  forte: 'Antes de encerrar, confirmo: aprovamos o calendário. A Ana envia a minuta até quarta, e eu publico na sexta. Alguém entendeu diferente?',
  porque: 'Há decisão, responsável e data. A pergunta final revela o mal-entendido antes que ele cause dano.',
  treino: 'Feche uma reunião fictícia com duas decisões, dois responsáveis e duas datas.',
  missao: 'Ofereça-se para resumir os encaminhamentos da próxima reunião.',
  quiz: ['Ficou decidido que "a equipe" fará o relatório. O que falta?', ['Uma pessoa responsável e uma data', 'Mais uma reunião para detalhar', 'Um grupo de mensagens'], 'Tarefa de todos costuma não ser de ninguém. Nome e data resolvem.'],
  carta: ['O que todo encaminhamento precisa ter?', 'Decisão, responsável e data.'] });

/* ---------- Projetos e palestras ---------- */
L({ id: 'pa1', t: 'pa', nome: 'Abra com o problema', seg: 60,
  tec: 'A plateia decide cedo se vai prestar atenção. Evite abrir com agradecimentos longos ou com a sua biografia. Comece por uma cena, uma pergunta real ou um dado verificado que mostre o problema. Depois, diga o que ela levará dali.',
  fraco: 'Boa tarde a todos, é um prazer enorme estar aqui, queria agradecer o convite, vou falar um pouquinho sobre contratações...',
  forte: 'Um processo parado na mesa tem, do outro lado, alguém esperando uma resposta. Boa tarde. Hoje vou mostrar três hábitos que fazem o processo andar.',
  porque: 'A cena cria interesse, e a promessa é clara. O cumprimento coube em duas palavras.',
  treino: 'Abra uma palestra sobre um tema que você domina: cena ou pergunta, cumprimento e promessa.',
  missao: 'Reescreva a abertura da sua última apresentação.',
  quiz: ['Qual abertura prende mais?', ['Uma cena curta que mostra o problema', 'O roteiro completo dos slides', 'Um pedido de desculpas pelo nervosismo'], 'O roteiro pode vir depois, em uma frase. Desculpas baixam a expectativa antes de você começar.'],
  carta: ['Como abrir uma palestra?', 'Com uma cena, pergunta ou dado verificado que mostre o problema, e depois a promessa.'] });

L({ id: 'pa2', t: 'pa', nome: 'Organize em três partes', seg: 90,
  tec: 'Para apresentar um projeto, responda: qual é o problema, o que propomos e o que precisamos de vocês. Anuncie a estrutura, siga-a e avise a cada passagem. Slide serve para mostrar o que a fala não consegue. Se você vai ler, o slide está cheio demais.',
  fraco: 'Este slide tem bastante texto, mas vou ler com vocês.',
  forte: 'São três pontos: o problema, a proposta e a decisão de hoje. Primeiro, o problema: as inscrições chegam por quatro canais.',
  porque: 'O ouvinte sabe onde está e quanto falta. A decisão esperada já foi anunciada.',
  treino: 'Apresente um projeto seu em 90 segundos: problema, proposta e pedido.',
  missao: 'Corte pela metade o texto de um slide.',
  quiz: ['Seu tempo caiu de 20 para 5 minutos. O que manter?', ['Problema, proposta e decisão necessária', 'Todos os slides, falando mais rápido', 'Só a introdução'], 'A estrutura cabe em qualquer duração. O detalhe vai por escrito.'],
  carta: ['Quais são as três partes da apresentação de um projeto?', 'Problema, proposta e o que preciso de vocês.'] });

L({ id: 'pa3', t: 'pa', nome: 'Conte uma história curta', seg: 75,
  tec: 'Uma história profissional precisa de quatro elementos: pessoa, obstáculo, virada e lição. Dê um detalhe concreto, como o lugar ou a frase dita. Preserve nomes e dados reais de pessoas atendidas. E termine dizendo por que contou aquilo.',
  fraco: 'Teve um caso uma vez, foi bem complicado, mas no fim deu tudo certo.',
  forte: 'Uma servidora do interior viajava seis horas para um curso de quatro. Quando gravamos as aulas, ela terminou a formação em casa. Por isso defendo o ensino a distância.',
  porque: 'Há pessoa, obstáculo e mudança. A última frase liga a história à proposta.',
  treino: 'Conte uma situação do trabalho que mudou sua forma de pensar, sem identificar ninguém.',
  missao: 'Anote três histórias profissionais suas, com uma linha cada.',
  quiz: ['O que não pode faltar no fim da história?', ['A ligação com a mensagem principal', 'Todos os detalhes do caso', 'Um desfecho engraçado'], 'Sem a ligação, a plateia gosta da história e esquece o motivo.'],
  carta: ['Quais são os quatro elementos de uma história curta?', 'Pessoa, obstáculo, virada e lição.'] });

L({ id: 'pa4', t: 'pa', nome: 'Perguntas difíceis e nervosismo', seg: 60,
  tec: 'Diante de uma pergunta difícil: ouça até o fim, pause, responda ao ponto central e volte à sua mensagem. Quanto ao nervosismo, não espere que suma. Decore as duas primeiras frases, chegue cedo e expire devagar antes de começar. O corpo costuma acalmar depois que a fala engrena.',
  fraco: 'Essa pergunta não tem muito a ver, mas enfim...',
  forte: 'A senhora perguntou sobre o custo. (pausa) O projeto usa a estrutura que já temos, e a manutenção ainda será orçada. O ganho principal é alcançar quem hoje fica de fora.',
  porque: 'A resposta é direta, reconhece o que ainda falta e retoma a mensagem.',
  treino: 'Alguém da plateia diz: "Isso já foi tentado e não funcionou". Responda.',
  missao: 'Liste as três perguntas que você mais teme sobre um projeto e escreva respostas de duas frases.',
  quiz: ['A pergunta é hostil. Qual é o melhor começo?', ['Nomear a preocupação e responder a ela', 'Devolver a hostilidade com ironia', 'Dizer que o tempo acabou'], 'A plateia avalia sua postura mais do que a pergunta. Calma e resposta direta vencem.'],
  carta: ['Quais são os passos para uma pergunta difícil?', 'Ouvir até o fim, pausar, responder ao ponto central e voltar à mensagem.'] });

/* ---------- Negociação ---------- */
L({ id: 'ne1', t: 'ne', nome: 'Procure o interesse', seg: 60,
  tec: 'Posição é o que a pessoa diz que quer. Interesse é o motivo. Duas posições podem ser incompatíveis e os interesses não. Pergunte "o que torna isso importante para você?" e ouça sem rebater. A solução costuma estar na resposta.',
  fraco: 'Eu preciso da sala na terça. Reservei primeiro.',
  forte: 'Preciso da terça porque o palestrante só pode nesse dia. E para vocês, o que pesa mais: o dia ou o tamanho da sala?',
  porque: 'Ao revelar o próprio motivo e perguntar o do outro, surgem saídas que a disputa escondia.',
  treino: 'Outro setor quer a mesma data que você. Descubra o interesse dele e proponha uma saída.',
  missao: 'Em um impasse de hoje, pergunte o motivo antes de defender o seu lado.',
  quiz: ['"Não aceito prazo menor que 30 dias." O que perguntar?', ['"O que precisa acontecer nesses 30 dias?"', '"E se forem 20?"', '"Por que tanto tempo?", em tom de cobrança'], 'A primeira revela a necessidade por trás do número. Barganhar cedo demais trava a conversa.'],
  carta: ['Qual é a diferença entre posição e interesse?', 'Posição é o que a pessoa diz querer. Interesse é o motivo.'] });

L({ id: 'ne2', t: 'ne', nome: 'Conheça sua alternativa', seg: 60,
  tec: 'Antes de negociar, responda: o que faço se não houver acordo? Essa é a sua melhor alternativa, conhecida pela sigla BATNA, em inglês. Ela define o que vale aceitar. Quem não tem alternativa aceita qualquer coisa. Melhore a sua antes da conversa.',
  fraco: 'Preciso fechar com vocês de qualquer jeito.',
  forte: 'Gostaria de fechar com vocês, e há outros formatos possíveis. O que faria a diferença é a entrega até março.',
  porque: 'Mostra interesse sem dependência e aponta o critério que decide.',
  treino: 'Você quer que um palestrante aceite condições menores que as habituais. Negocie sabendo que tem um plano B.',
  missao: 'Para uma negociação próxima, escreva seu plano B em uma frase.',
  quiz: ['A proposta final é pior do que o seu plano B. O que fazer?', ['Recusar com cordialidade e seguir o plano B', 'Aceitar, pelo tempo já investido', 'Ameaçar para conseguir mais'], 'O plano B existe para isso. O tempo gasto não torna bom um acordo ruim.'],
  carta: ['O que é a melhor alternativa (BATNA)?', 'O que eu faço se não houver acordo.'] });

L({ id: 'ne3', t: 'ne', nome: 'Faça concessões com troca', seg: 60,
  tec: 'Concessão de graça ensina o outro a pedir mais. Prefira a fórmula "se... então": "se a entrega for em fevereiro, então consigo antecipar a reunião". Comece pelo que custa pouco a você e vale muito para o outro. No serviço público, só ofereça o que está na sua competência.',
  fraco: 'Tudo bem, eu cedo. E isso também. Pode ser.',
  forte: 'Se vocês enviarem o material até sexta, então consigo incluir a divulgação na próxima semana.',
  porque: 'Cada lado dá e recebe. A condição veio antes da oferta.',
  treino: 'Um parceiro pede três mudanças no acordo. Responda com pelo menos uma troca "se... então".',
  missao: 'Liste duas coisas que custam pouco a você e valem muito para outra pessoa.',
  quiz: ['Pediram algo fora da sua competência. Qual é a resposta certa?', ['"Isso depende da autoridade competente. Posso encaminhar o pedido."', '"Pode contar com isso."', '"Impossível, nem adianta pedir."'], 'Prometer o que não é seu cria problema para todos. Encaminhar mantém a porta aberta.'],
  carta: ['Qual é a fórmula para conceder sem perder valor?', '"Se... então": a condição vem antes da oferta.'] });

L({ id: 'ne4', t: 'ne', nome: 'Saia do impasse', seg: 60,
  tec: 'Quando a conversa trava, mude alguma coisa: o tema, a ordem, as pessoas ou o momento. Resuma os pontos já acordados, porque eles lembram o progresso. Depois, use um critério externo, como preço de mercado, norma ou precedente. Assim, ninguém precisa ceder ao outro.',
  fraco: 'Então não tem acordo. Cada um sabe de si.',
  forte: 'Já concordamos no objeto e no prazo. Falta o valor. Que tal usarmos os contratos recentes de outros órgãos como referência?',
  porque: 'O avanço fica visível e o critério é objetivo. Os dois lados seguem com a cabeça erguida.',
  treino: 'A negociação parou no valor. Resuma os acordos e proponha um critério objetivo.',
  missao: 'Pense em um impasse atual e identifique um critério externo que os dois aceitariam.',
  quiz: ['Os ânimos esquentaram. Qual é o melhor passo?', ['Propor uma pausa com hora para voltar', 'Dar o ultimato enquanto há pressão', 'Ceder para acabar logo'], 'A pausa com retorno marcado esfria a conversa sem abandoná-la.'],
  carta: ['O que fazer em um impasse?', 'Resumir o que já foi acordado e propor um critério externo.'] });

/* ---------- Minhas competências ---------- */
L({ id: 'co1', t: 'co', nome: 'Fale de resultados', seg: 60,
  tec: 'Arrogância é dizer que você é bom. Competência é mostrar o que mudou. Use contexto, ação e resultado, e reconheça a equipe sem sumir: "a equipe fez X, e a minha parte foi Y". Se não tiver número, descreva o antes e o depois. Nunca invente um dado.',
  fraco: 'Sou muito dedicado, proativo e perfeccionista.',
  forte: 'As certidões atrasavam porque cada curso tinha um modelo. Criei um modelo único com a equipe, e o pedido passou a sair no mesmo dia.',
  porque: 'O ouvinte conclui sozinho que você é competente. Essa conclusão vale mais do que o adjetivo.',
  treino: 'Conte uma entrega sua com contexto, ação e resultado, deixando clara a sua parte.',
  missao: 'Comece uma lista das suas entregas do ano, com uma linha para cada.',
  quiz: ['O trabalho foi de equipe. Como contar?', ['Reconhecer o grupo e dizer qual foi a minha parte', 'Dizer "eu fiz" para simplificar', 'Dizer só "nós", para não parecer vaidoso'], '"Eu" apaga os colegas, e "nós" apaga você. As duas informações cabem na mesma frase.'],
  carta: ['Como mostrar competência sem arrogância?', 'Contexto, ação e resultado, deixando clara a minha parte.'] });

L({ id: 'co2', t: 'co', nome: 'Puxe conversa e mantenha contato', seg: 60,
  tec: 'Networking é interesse genuíno com continuidade. Comece pelo contexto em comum, faça uma pergunta aberta e aproveite algo da resposta. Até dois dias depois, mande uma mensagem curta, citando a conversa. Ofereça algo útil antes de pedir.',
  fraco: 'Oi, tudo bem? Aqui está meu contato, qualquer coisa me chama.',
  forte: 'Gostei da sua pergunta sobre residência jurídica. Como funciona no seu órgão? (ouve) Temos um edital parecido. Posso enviar a você?',
  porque: 'A conversa nasce de algo real e termina com um motivo para o próximo contato.',
  treino: 'No intervalo de um evento, puxe conversa com uma pessoa que você admira.',
  missao: 'Mande mensagem a um contato antigo com algo útil para ele, sem pedir nada.',
  quiz: ['Como encerrar bem uma conversa em um evento?', ['Agradecer, citar um ponto e combinar o próximo contato', 'Sair de fininho quando chegar outra pessoa', 'Pedir uma indicação de emprego'], 'O encerramento é o que fica na memória. Pedir cedo demais esfria a relação.'],
  carta: ['O que fazer até dois dias depois de conhecer alguém?', 'Mandar uma mensagem curta que cite a conversa.'] });

L({ id: 'co3', t: 'co', nome: 'Responda em entrevistas com STAR', seg: 90,
  tec: 'Para perguntas como "conte uma situação em que...", use STAR: situação, tarefa, ação e resultado. Gaste pouco tempo na situação e a maior parte na ação, porque é ali que aparece como você pensa. Feche com o que aprendeu.',
  fraco: 'Ah, conflito sempre tem, né? Eu procuro conversar e resolver.',
  forte: 'Duas áreas discordavam sobre um prazo, e eu conduzia o processo. Ouvi cada uma em separado, vi que a dúvida era a mesma e propus um cronograma único. O processo seguiu na data. Aprendi a ouvir antes de reunir.',
  porque: 'É um caso concreto, com a sua ação no centro. O entrevistador consegue imaginar você no cargo.',
  treino: 'Responda: "Conte uma situação em que precisou resolver um conflito no trabalho".',
  missao: 'Prepare três histórias STAR: um conflito, um erro e uma conquista.',
  quiz: ['"Qual é o seu maior defeito?" Qual é a melhor resposta?', ['Uma dificuldade real e o que já faço para melhorar', '"Sou perfeccionista."', '"Não vejo nenhum relevante."'], 'O entrevistador avalia autoconhecimento. A resposta pronta transmite o contrário.'],
  carta: ['O que significa STAR?', 'Situação, tarefa, ação e resultado. O foco fica na ação.'] });

L({ id: 'co4', t: 'co', nome: 'Por que você para este cargo', seg: 75,
  tec: 'Ligue três pontos: o que o cargo precisa, a prova de que você já faz algo parecido e o que pretende entregar no início. Pesquise o órgão antes. Termine com uma boa pergunta, porque entrevista também é conversa entre profissionais.',
  fraco: 'Porque é uma grande oportunidade para a minha carreira.',
  forte: 'O cargo pede alguém que una direito e gestão. É o que faço hoje nas contratações. Nos primeiros meses, eu mapearia os processos parados. Qual é hoje o maior desafio da área?',
  porque: 'A resposta trata da necessidade deles, não da sua. A pergunta final mostra interesse real.',
  treino: 'Responda: "Por que devemos escolher você?" para o cargo que você deseja.',
  missao: 'Escreva três necessidades do cargo que você quer e uma prova sua para cada uma.',
  quiz: ['Perguntam sobre um requisito que você não tem. O que dizer?', ['Reconhecer, citar algo próximo e como vou aprender', 'Dizer que tem e estudar depois', 'Mudar de assunto'], 'A mentira aparece na primeira tarefa. Honestidade com plano transmite maturidade.'],
  carta: ['Quais são os três pontos de "por que você"?', 'Necessidade do cargo, prova de que já faço e o que entrego no início.'] });

/* ---------- Prova oral ---------- */
L({ id: 'or1', t: 'or', nome: 'Monte a resposta em voz alta', seg: 90,
  tec: 'A banca quer ver raciocínio organizado. Use quatro passos: conceito, fundamento, controvérsia e conclusão. Responda primeiro ao que foi perguntado e só depois aprofunde. Pare quando terminar: falar além do necessário abre a porta para perguntas que você não escolheu.',
  fraco: 'Bom, a Defensoria, né, ela tem várias atribuições, a Constituição fala, e tem aquela lei também da ação civil pública...',
  forte: 'Sim, Excelência. A Defensoria tem legitimidade para propor ação civil pública. O fundamento está no art. 5º, II, da Lei 7.347/85, com a redação da Lei 11.448/07. O Supremo confirmou a constitucionalidade na ADI 3943.',
  porque: 'A resposta vem primeiro, o fundamento é preciso e a fala termina no ponto certo.',
  treino: 'Explique à banca a diferença entre prescrição e decadência: conceito, fundamento, controvérsia e conclusão.',
  missao: 'Escolha um tema do edital e explique-o em voz alta, sem consultar nada.',
  quiz: ['A banca pergunta algo que pede "sim" ou "não". Como começar?', ['Com o sim ou o não, seguido do fundamento', 'Com a evolução histórica do instituto', 'Com todas as correntes doutrinárias'], 'Responder primeiro mostra segurança. A divergência vem depois, se for relevante.'],
  carta: ['Quais são os quatro passos da resposta oral?', 'Conceito, fundamento, controvérsia e conclusão.'] });

L({ id: 'or2', t: 'or', nome: 'Quando você não sabe', seg: 45,
  tec: 'O branco acontece com todos. Ganhe alguns segundos com uma pausa, parta de um princípio ou instituto próximo e construa o raciocínio. Se realmente não souber, admita com serenidade. Inventar artigo ou julgado é pior do que reconhecer o limite.',
  fraco: 'Ai, meu Deus, eu estudei isso... Acho que tem uma súmula, a 300 e alguma coisa...',
  forte: 'Excelência, não me recordo do dispositivo específico. Partindo do princípio do contraditório, entendo que a parte deveria ser ouvida antes da decisão.',
  porque: 'Há honestidade, método e conclusão. A banca enxerga raciocínio mesmo sem o artigo.',
  treino: 'A banca perguntou algo que você não lembra. Admita o limite e raciocine a partir de um princípio.',
  missao: 'Decore uma frase sua para o branco e treine até sair natural.',
  quiz: ['Você lembra da tese, mas não do número do julgado. O que fazer?', ['Expor a tese e dizer que não recorda o número', 'Citar um número aproximado', 'Omitir a jurisprudência'], 'A tese é o que importa. Um número errado derruba uma resposta certa.'],
  carta: ['O que fazer diante do branco?', 'Pausar, partir de um princípio próximo e raciocinar. Nunca inventar.'] });

L({ id: 'or3', t: 'or', nome: 'Resista à pressão da banca', seg: 60,
  tec: '"O senhor tem certeza?" pode ser teste, pista ou correção. Pause e refaça o raciocínio. Se continuar convencido, mantenha a posição e repita o fundamento. Se perceber o erro, corrija-se em uma frase e siga. Firmeza não é teimosia, e mudar a cada pergunta transmite insegurança.',
  fraco: 'Não... quer dizer, então é o contrário? O senhor tem razão.',
  forte: 'Mantenho, Excelência. O fundamento é a literalidade do dispositivo. Reconheço a posição contrária, que parte de uma interpretação teleológica.',
  porque: 'O candidato mostra convicção e conhece o argumento oposto, sem confrontar o examinador.',
  treino: 'Defenda uma tese jurídica. A banca diz: "Há quem entenda o contrário". Responda.',
  missao: 'Peça a alguém que pergunte "tem certeza?" três vezes enquanto você explica um tema.',
  quiz: ['Você percebeu que errou no meio da resposta. O que fazer?', ['"Retifico, Excelência", e dar a resposta certa', 'Seguir e torcer para não notarem', 'Pedir desculpas várias vezes'], 'A correção curta mostra controle. Desculpas em excesso gastam tempo e ampliam o erro.'],
  carta: ['Como reagir a "tem certeza?"', 'Pausar, refazer o raciocínio e então manter com fundamento ou retificar em uma frase.'] });

L({ id: 'or4', t: 'or', nome: 'Fale como a carreira que você quer', seg: 90,
  tec: 'Cada carreira tem um olhar. A Defensoria parte da pessoa vulnerável e do acesso à justiça. A Magistratura pondera os dois lados com imparcialidade. O Ministério Público defende a ordem jurídica e os interesses sociais. Conheça a posição institucional, mas indique também o entendimento dos tribunais superiores.',
  fraco: 'Dar a mesma resposta decorada em qualquer banca.',
  forte: 'Na Defensoria: "O entendimento dos tribunais é este. Na atuação defensiva, há argumentos para sustentar a tese mais protetiva, e começo por dois deles".',
  porque: 'O candidato separa o que é direito vigente do que é tese, e demonstra vocação para a função.',
  treino: 'Escolha uma carreira e responda: "Por que o senhor quer este cargo?", ligando sua história à função.',
  missao: 'Leia no edital os critérios de avaliação da prova oral e anote os pesos.',
  quiz: ['Em prova da Magistratura, a tese defensiva contraria súmula vinculante. Como responder?', ['Expor a súmula vinculante, que obriga o juiz, e mencionar a crítica', 'Defender só a tese, por convicção', 'Evitar tomar posição'], 'A súmula vinculante obriga os órgãos do Judiciário. Mencionar a crítica mostra repertório sem descuidar da função.'],
  carta: ['Qual é o olhar de cada carreira?', 'Defensoria: vulnerável e acesso à justiça. Magistratura: imparcialidade. MP: ordem jurídica e interesses sociais.'] });

/* Ordem sugerida para a primeira semana. Depois dela, vale a trilha escolhida. */
const SEMANA = ['el1', 'el2', 'el3', 'ch1', 'ch2', 'au1', 'el4'];

const CENAS = [
  { id: 'chefe', nome: 'Conversa com o chefe', papel: 'o chefe do setor em um órgão público, ocupado, justo e objetivo', pede: 'O que você quer tratar com ele?', ex: 'Pedir prazo maior para um relatório' },
  { id: 'gov', nome: 'Encontro com o governador', papel: 'um governador de estado fictício, cordial, apressado, cercado de assessores', pede: 'O que você quer levar a ele?', ex: 'Apresentar um projeto de capacitação' },
  { id: 'cons', nome: 'Presidenta do conselho', papel: 'a presidenta de um conselho superior, formal, técnica e atenta a riscos', pede: 'Qual é o assunto?', ex: 'Incluir um tema na pauta' },
  { id: 'reuniao', nome: 'Reunião com resistência', papel: 'um colega influente na reunião, cético, que tende a interromper', pede: 'Que ideia você vai defender?', ex: 'Adotar inscrições só pelo sistema' },
  { id: 'plateia', nome: 'Perguntas após a palestra', papel: 'uma pessoa exigente da plateia, que pede dados e exemplos', pede: 'Qual foi o tema da palestra?', ex: 'Ensino a distância no serviço público' },
  { id: 'negocio', nome: 'Negociação', papel: 'o representante da outra parte em uma negociação, educado, mas firme', pede: 'O que está em negociação?', ex: 'Data e condições de um curso' },
  { id: 'entrevista', nome: 'Entrevista de emprego', papel: 'uma entrevistadora experiente para um cargo importante, que aprofunda respostas vagas', pede: 'Qual é o cargo?', ex: 'Assessor jurídico de diretoria' },
  { id: 'dpe', nome: 'Prova oral: Defensoria', papel: 'um examinador de prova oral para Defensor Público', oral: true, pede: 'Qual é o ponto ou a matéria?', ex: 'Tutela coletiva' },
  { id: 'juiz', nome: 'Prova oral: Magistratura', papel: 'uma examinadora de prova oral para Juiz de Direito Substituto', oral: true, pede: 'Qual é o ponto ou a matéria?', ex: 'Prescrição e decadência' },
  { id: 'mp', nome: 'Prova oral: Ministério Público', papel: 'um examinador de prova oral para Promotor de Justiça', oral: true, pede: 'Qual é o ponto ou a matéria?', ex: 'Improbidade administrativa' }
];
