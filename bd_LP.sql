-- PostgreSQL. Execute em um banco vazio.
BEGIN;

-- Usuários: a senha é armazenada como hash bcrypt.
-- Dados de login ficam no banco e em cargas locais privadas.
CREATE TABLE usuario (
    id_usuario SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(254) NOT NULL UNIQUE,
    senha_hash VARCHAR(100) NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT usuario_email_normalizado CHECK (email = lower(btrim(email)))
);
ALTER TABLE usuario ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE usuario FROM PUBLIC;

-- Cadastre contas pelo comando usuario:criar ou usuario:sql, fora do Git.

create table area (
ida serial primary key,
nomea varchar (50) not null
);
insert into area (nomea) values ('Literatura'), ('Gramática');


create table tema (
idt serial primary key,
area integer references area(ida) not null,
nomet varchar (50) not null,
incidencia varchar (50) not null
);
insert into tema (area, nomet, incidencia) values (1, 'Pré-Modernismo', 'Média'), (1, 'Romantismo', 'Alta'), (2, 'Variação Linguística', 'Alta'), (2, 'Análise Sintática', 'Média');


create table vestibular (
idv serial primary key,
ano integer not null,
instituicao varchar (70) not null
);
insert into vestibular (ano, instituicao) values (2015, 'ENEM PPL'),
(2020,'Unifesp'),
(2015, 'ENEM'),
(2003, 'Mackenzie'),
(2008, 'Uel'),
(2017, 'Unesp'),
(2017, 'Fuvest'),
(2012, 'ENEM PPL'),
(2020, 'Unicamp'),
(2001,'Uel'),
(2004, 'PUC'),
(2016, 'ENEM'),
(2001, 'PUC'),
(2024, 'Unicamp'),
(2024, 'UECE'),
(2023, 'PUC'),
(2022, 'UEMG'),
(2004, 'UFRRJ'),
(2023, 'ENEM'),
(2020, 'UFPR'),
(2016, 'Unicamp'),
(2010, 'Mackenzie'),
(2026, 'SESI editora'),
(2022, 'ENEM'),
(2018, 'PUC'),
(2020, 'PUC'),
(2019, 'ENEM'),
(2021, 'Fuvest');


create table dificuldade (
idd serial primary key,
nomed varchar (50) not null
);
insert into dificuldade (nomed) values ('Alta'), ('Média'), ('Baixa');


create table questao (
idq serial primary key,
vestibular integer references vestibular(idv) not null,
tema integer references tema(idt) not null,
dificuldade integer references dificuldade(idd),
imagem varchar (50),
enunciado varchar (5000) not null,
alt_a varchar (1000),
alt_b varchar (1000),
alt_c varchar (1000),
alt_d varchar (1000),
alt_e varchar (1000),
resposta varchar (2000) not null,
comentario varchar (2000) not null,
material varchar (500) not null
);
insert into questao (vestibular, tema, dificuldade, imagem, enunciado,alt_a, alt_b, alt_c, alt_d, alt_e, resposta, comentario, material) values
(1,4,2,'', 'Antropoceno: considerado uma nova época geológica em que, pela primeira vez na história do planeta, as mudanças ambientais são resultado da intervenção humana.
Considerando o período “Se a gente desestabilizar esse padrão, talvez nossa mente sofra uma espécie de ruptura, como se caíssemos num abismo”, assinale a alternativa que indica, respectivamente, as relações lógico-sintáticas aí expressas.',
'a) Hipótese, suposição, comparação.',
'b) Causa, consequência, conclusão.',
'c) Causa, oposição, analogia.',
'd) Hipótese, consequência, conformidade.',
'',
'A) Hipótese, suposição, comparação.',
'Se a gente desestabilizar esse padrão...: O conectivo "Se" estabelece uma hipótese ou condição para que algo aconteça.
...talvez nossa mente sofra uma espécie de ruptura...: O uso do advérbio "talvez" indica uma consequência possível (ou suposição) decorrente da hipótese anterior.
...como se caíssemos num abismo: O conectivo "como se" estabelece uma comparação hipotética (analogia) para ilustrar a sensação da ruptura.',
'https://www.colegiogeracao.com.br/wp-content/uploads/2019/02/9ANO-MATERIAL-COMPLEMENTAR-CONJUNCOES.pdf'),

(2,3,1,'','“Machado de Assis com sotaque carioca? ‘Brás Cubas’ ganha um novo viral.”
Mais de cem anos após sua primeira publicação, o livro Memórias Póstumas de Brás Cubas voltou a ser assunto no Brasil. Com o sucesso de um TikTok, em que uma leitora americana se encantava pela obra de Machado de Assis, mais discussões sobre o livro e o autor vieram à tona — e uma nova brincadeira tomou conta das redes sociais.
Como relembrado por internautas, Machado de Assis nasceu e viveu no Rio de Janeiro. Com isso, muitos retomaram uma discussão que surgiu em 2021: qual era o sotaque do escritor? “Ele provavelmente falava ‘Memóriax Poxtumax de Braix Cubax’”, brincou um usuário do X (antigo Twitter).
Conhecida por seu sotaque carregado, a influenciadora Baueny Barroco entrou na brincadeira e releu o primeiro trecho de Memórias Póstumas de Brás Cubas em “carioquês”. O áudio rapidamente viralizou e, no último sábado, 25, até a apresentadora Maria Beltrão entrou na brincadeira.
Disponível em: Estadão. Acesso em: 27 jun. 2024.

A notícia, ao abordar o possível sotaque de Machado de Assis, remete ao fenômeno da variação geográfica ou diatópica. Sobre o fenômeno da variação linguística, é correto afirmar que uma língua se constitui:' ,
'a) Homogeneamente ao longo do tempo, pois é utilizada da mesma forma por falantes de diferentes lugares e idades.',
'b) Heterogeneamente ao longo do tempo, pois as diferenças entre os sotaques a tornam incompreensível.',
'c) Homogeneamente ao longo do tempo, pois se deve manter coerente com sua formação original.',
'd) Heterogeneamente ao longo do tempo, pois vários fatores extralinguísticos contribuem para sua variação.',
'e) Heterogeneamente ao longo do tempo, pois as gramáticas prescrevem que os usos da língua devem ser variados.',
'D) Heterogeneamente ao longo do tempo, pois vários fatores extralinguísticos contribuem para sua variação.',
'A variação linguística demonstra que uma língua não é um bloco único e imutável; ela se constitui de forma heterogênea pois são vários fatores que a moldam, não apenas um tipo deles.
As outras opções estão incorretas porque a língua não é homogênea (mesma forma para todos) e as gramáticas normativas, em geral, buscam padronizar a língua, e não prescrever a variação.',
'https://www.todamateria.com.br/variacoes-linguisticas/'),

(3,3,1,'','— Não, mãe. Perde a graça. Este ano, a senhora vai ver. Compro um barato.
— Barato? Admito que você compre uma lembrancinha barata, mas não diga isso a sua mãe. É fazer pouco-caso de mim.
— Ih, mãe, a senhora está por fora mil anos. Não sabe que barato é o melhor que tem, é um barato!
— Deixe eu escolher, deixe...
— Mãe é ruim de escolha. Olha aquele blazer furado que a senhora me deu no Natal!
— Seu porcaria, tem coragem de dizer que sua mãe lhe deu um blazer furado?
— Viu? Não sabe nem o que é furado? Aquela cor já era, mãe, já era!
                                             Carlos Drummond de Andrade
O modo como o filho qualifica os presentes é incompreendido pela mãe, e essas escolhas lexicais revelam diferenças entre os interlocutores, que estão relacionadas',
'a) à linguagem infantilizada.',
'b) ao grau de escolaridade.',
'c) à dicotomia de gêneros.',
'd) às especificidades de cada faixa etária.',
'e) à quebra de regras da hierarquia familiar.',
' D) Às especificidades de cada faixa etária.',
'O entrave na comunicação entre mãe e filho tem raiz na faixa etária a que cada um deles pertence. O jovem utiliza muitas gírias, que, nesse caso, consistem na ressignificação de palavras (“barato" e “furado”) já conhecidas pela mãe, que , por sua vez, não conhece os novos sentidos atribuídos aos vocábulos escolhidos por seu filho.',
'https://www.todamateria.com.br/variacoes-linguisticas/'),

(2,1,1,'','O sapo-tanoeiro
Diz: — “Meu cancioneiro
É bem martelado.

Vede como primo
Em comer os hiatos!
Que arte! E nunca rimo
Os termos cognatos.

O meu verso é bom
Frumento sem joio.
Faço rimas com
Consoantes de apoio.

Vai por cinquenta anos
Que lhes dei a norma:
Reduzi sem danos
A formas a forma.

Clame a saparia
Em críticas céticas:
Não há mais poesia
Mas há artes poéticas.”

Manuel Bandeira – “Os Sapos”

No trecho, o “sapo-tanoeiro” representa uma sátira aos:',
'a) modernistas.',
'b) românticos.',
'c) naturalistas.',
'd) parnasianos.',
'e) árcades.',
'D) parnasianos.',
'O poema é uma crítica feroz aos poetas parnasianos, que valorizavam o rigor formal, a métrica perfeita e a "arte pela arte". ',
'https://www.youtube.com/watch?v=4DyqFAIUHg4'),

(4,2,1,'','Do tamarindo a flor abriu-se, há pouco,
Já solta o bogari mais doce aroma!
Como prece de amor, como estas preces,
No silêncio da noite o bosque exala.

Gonçalves Dias

A natureza, nesse fragmento romântico,',
'a) é concebida como uma força indomável que submete o eu lírico a uma experiência erótica instintiva.',
'b) expressa sentimentos amorosos.',
'c) é representada por divindade mítica da tradição clássica.',
'd) funciona apenas como quadro cenográfico para o idílio amoroso.',
'e) é recriada objetivamente, com base em elementos da fauna e da flora nacionais.',
'B) expressa sentimentos amorosos.',
'O texto estabelece uma comparação direta entre os elementos da natureza (a flor do tamarindo, o aroma do bogari) e o sentimento do eu lírico ("Como prece de amor, como estas preces").
Neste contexto do Romantismo, a natureza não é apenas um cenário (o que invalida a d), mas sim uma extensão do estado emocional do poeta, servindo para exteriorizar e expressar seus sentimentos de amor e religiosidade.',
'https://www.youtube.com/watch?v=MA3NlybDtfc'),

(5,2,2,'../assets/img6.png','A questão apresenta a pintura “Primeira Missa no Brasil” (1860), de Victor Meirelles, e as afirmações:
I. O Romantismo acadêmico brasileiro rompeu totalmente com os modelos europeus e destacou-se pela grande originalidade formal.
II. A pintura romântica brasileira esteve ligada ao projeto de construção da identidade nacional promovido pelo Império.
III. O Romantismo valorizava sobretudo a razão e a retomada das formas clássicas da Antiguidade.
IV. A representação idealizada do indígena e da natureza brasileira foi uma das marcas do Romantismo nacional.

Assinale a alternativa correta.',
'a) I e II',
'b) I e III',
'c) II e IV',
'd) I, III e IV',
'e) II, III e IV',
'C) II e IV.',
'I. Incorreta. O Romantismo acadêmico brasileiro seguiu de perto os modelos europeus ensinados na Academia Imperial de Belas Artes, em vez de romper com uma "grande originalidade".
II. Correta. O movimento estava inserido no projeto de construção da nação promovido pelo Estado Imperial (D. Pedro II), visando criar uma história e uma cultura oficial para o Brasil.
III. Incorreta. A busca pela razão e formas do passado clássico é característica do Neoclassicismo, não do Romantismo.
IV. Correta. O "Indianismo" foi uma marca central do Romantismo brasileiro, utilizando a figura do indígena e a natureza como símbolos de uma identidade nacional única e diferenciada da europeia.',
'https://vestibulares.estrategia.com/portal/materias/literatura/primeira-geracao-romantica/'),

(6,2,3,'','Sala em casa do Juiz de paz. Mesa no meio com papéis; cadeiras. Entra o Juiz de Paz vestido de calça branca, rodaque de riscado, chinelas verdes e sem gravata.
Juiz: Vamo-nos preparando para dar audiência. (arranja os papéis) O escrivão já tarda; sem dúvida está na venda do Manuel do Coqueiro...
O último recruta que se fez já vai me fazendo peso. Nada, não gosto de presos em casa. Podem fugir, e depois dizem que o Juiz recebeu algum presente.
(batem à porta) Quem é? Pode entrar. (entra um preto com um cacho de bananas e uma carta, que entrega ao Juiz. Juiz, lendo a carta)
"Ilmo. Sr. — Muito me alegro de dizer a V. Sa. que a minha ao fazer desta é boa, e que a mesma desejo para V. Sa. pelos circunlóquios com que lhe venero".
(deixando de ler) Circunlóquios... Que nome em breve! O que quererá ele dizer?
Continuemos. (lendo) "Tomo a liberdade de mandar a V. Sa. um cacho de bananas-maçãs para V. Sa. comer com a sua boca e dar também a comer à Sra. Juíza e aos Srs. Juizinhos. V. Sa. há de reparar na insignificância do presente; porém,
Ilmo. Sr., as reformas da Constituição permitem a cada um fazer o que quiser, e mesmo fazer presentes;
ora, mandando assim as ditas reformas, V. Sa. fará o favor de aceitar as ditas bananas, que diz minha Teresa Ova serem muito boas. No mais, receba as ordens de quem é seu venerador e tem a honra de ser — Manuel André de Sapiruruca."
— Bom, tenho bananas para a sobremesa.
Ó pai, leva estas bananas para dentro e entrega à senhora. Toma lá um vintém para teu tabaco. (sai o negro) O certo é que é bem bom ser Juiz de paz cá pela roça. De vez em quando temos nossos presentes de galinhas, bananas, ovos, etc., etc.
(batem à porta) Quem é?Escrivão (dentro): Sou eu.Juiz: Ah, é o escrivão. Pode entrar.

Comédias (1833-1844), 2007.

Quais personagens participam da cena? A que personagem se refere o pronome “teu” em “Toma lá um vintém para teu tabaco.”? Qual a finalidade da carta enviada por Manuel André da Sapiruruca?',
'',
'',
'',
'',
'',
'Na cena IX da comédia O Juiz de Paz da roça, de Martins Pena, participa o próprio juiz, o escrivão que intervém no final do excerto e o mensageiro denominado de “preto” a quem o juiz se dirige quando usa o pronome “teu” na frase “Toma lá um vintém para teu tabaco”.
A carta enviada por Manuel André da Sapiruruca pretende estabelecer relações de proximidade com um magistrado que poderá, no futuro, favorecê-lo em alguma instância judicial.
Além do mais, na parte final da fala do juiz, o espectador fica sabendo que tal comportamento é usual e corriqueiro nas relações entre roceiros e juízes:
”O certo é que é bem bom ser Juiz de paz cá pela roça. De vez em quando temos nossos presentes de galinhas, bananas, ovos, etc., etc.”.',
'(Comentário dentro da resposta)',
'https://www.youtube.com/watch?v=f9No4PrMiJk'),

(7,2,2,'','Nasceu o dia e expirou.
Já brilha na cabana de Araquém o fogo, companheiro da noite. Correm lentas e silenciosas no azul do céu as estrelas, filhas da lua, que esperam a volta da mãe ausente.
Martim se embala docemente; e como a alva rede que vai e vem, sua vontade oscila de um a outro pensamento...
Iracema recosta-se langue ao punho da rede; seus olhos negros e fúlgidos, ternos olhos de sabiá, buscam o estrangeiro, e lhe entram n`alma...

José de Alencar – Iracema

Atente para as seguintes afirmações, extraídas e adaptadas de um estudo do crítico Augusto Meyer sobre José de Alencar:
I. "Nesta obra, assim como nos poemas americanos dos nossos poetas, palpita um sentimento sincero de distância poética e exotismo, de coisa notável por estranha para nós, embora a rotulemos como nativa."
II. "Mais do que diante de um relato, estamos diante de um poema, cujo conteúdo se concentra a cada passo na magia do ritmo e na graça da imagem."
III. O terceiro ponto aborda o uso do "bom selvagem" para criar um romance histórico com estrutura de cavalaria.

É compatível com o trecho de Iracema aqui reproduzido, considerado no contexto dessa obra, o que se afirma em',
'a) I, apenas',
'b) III, apenas',
'c) I e II, apenas',
'd) II e III, apenas',
'e) I, II e III',
'C) I e II, apenas.',
'A proposição [III] é incorreta, pois o enredo da narrativa não reproduz as de “capa e espada”, oriundas da novela de cavalaria. Trata-se de um romance histórico-indianista que desenvolve uma narrativa épico-lírica ou mitopoética. Como as demais são verdadeiras, está correta a opção [C].',
'https://www.youtube.com/watch?v=SUsBeE6STdg'),

(8,4,2,'','Eu sei que a gente se acostuma. Mas não devia.
A gente se acostuma a morar em apartamentos de fundos e a não ter outra vista que não as janelas ao redor.
E porque não tem vista, logo se acostuma a não olhar para fora.
E porque não olha para fora, logo se acostuma a não abrir de todo as cortinas.
E porque não abre as cortinas, logo se acostuma a acender mais cedo a luz.
E porque à medida que se acostuma, esquece o sol, esquece o ar, esquece a amplidão.

Marina Colasanti – “Eu sei, mas não devia”

A progressão textual do fragmento ocorre principalmente por meio',
'a) do emprego de vocabulário rebuscado, possibilitando a elegância do raciocínio.',
'b) da repetição de estruturas, garantindo o paralelismo sintático e de ideias.',
'c) da apresentação de argumentos lógicos, constituindo blocos textuais independentes.',
'd) da ordenação de orações justapostas, dispondo as informações de modo paralelo.',
'e) da estruturação de frases ambíguas, construindo efeitos de sentido apostos.',
'B) da repetição de estruturas, garantindo o paralelismo sintático e de ideias.',
'A progressão textual é o processo pelo qual o texto se constrói com a introdução de informação nova, ligada à informação que já é do conhecimento do leitor ou que lhe é fornecida no próprio texto. Na crônica de Marina Colasanti, essa continuidade é conseguida através da repetição de orações coordenadas sindéticas aditivas iniciadas que acrescentam uma nova justificativa às ideias expostas no último segmento. Ou seja, a repetição das conjunções “e” e “porque” garantem o paralelismo sintático e de ideias. Assim, é correta a alternativa [B].',
'https://www12.senado.leg.br/manualdecomunicacao/estilos/paralelismo-sintatico'),

(9,3,3,'../assets/img10.png', 'As palavras organizadas comunicam sempre alguma coisa, que nos toca porque obedece a certa ordem. Quando recebemos o impacto de uma produção literária, oral ou escrita, ele é devido à fusão inextricável da mensagem com a sua organização.
Em palavras usuais: o conteúdo de uma obra literária só atua por causa da forma.Adaptado de Antonio Candido, "O direito à literatura", em Vários escritos.

São Paulo: Ouro sobre azul e Duas Cidades, 2004, p.175."

A obra Sobrevivendo no Inferno do grupo Racionais MCs é composta pelas canções e pelo projeto editorial da capa e contracapa do CD.
Nesse projeto editorial, encontram-se elementos visuais e verbais que estabelecem um jogo de formas e sentidos.
Com base na afirmação de Antonio Candido, é correto afirmar que a organização desses elementos',
'a) produz uma simetria entre som e sentido, sendo que tal simetria indica que os símbolos religiosos são uma resposta à violência.',
'b) configura um sistema de oposições, uma vez que imagens e palavras estabelecem tensões materiais e espirituais, constitutivas do sentido das canções.',
'c) configura uma sintaxe poética de ordem espiritual. Essa sintaxe espelha o caos e as injustiças vividos na periferia das grandes cidades.',
'd) produz uma lógica poética racional. Essa lógica se explicita na vitória do crime sobre a visão de mundo presente nos versículos bíblicos transcritos.',
'',
'B) configura um sistema de oposições, uma vez que imagens e palavras estabelecem tensões materiais e espirituais, constitutivas do sentido das canções.',
'As imagens de uma cruz na capa e um revólver na contracapa do CD, acompanhadas ambas de frases bíblicas, estabelecem oposição de sentido entre valores religiosos de convivência pacífica e fraterna e comportamentos violentos. A mesma tensão está presente nas letras das canções que compõem o CD “Sobrevivendo no Inferno”, como transcrito em [B].',
'https://www.youtube.com/watch?v=8s8T9dvDTEA'),

(10,1,1,'','Assinale a alternativa incorreta sobre o Pré-Modernismo:',
'a) Não se caracterizou como uma escola literária com princípios estéticos bem delimitados, mas como um período de prefiguração das inovações temáticas e linguísticas do Modernismo.',
'b) Algumas correntes de vanguarda do início do século XX, como o Futurismo e o Cubismo, exerceram grande influência sobre nossos escritores pré-modernistas, sobretudo na poesia.',
'c) Tanto Lima Barreto quanto Monteiro Lobato são nomes significativos da literatura pré-modernista produzida nos primeiros anos do século XX, pois problematizam a realidade cultural e social do Brasil.',
'd) Euclides da Cunha, com a obra Os Sertões, ultrapassa o relato meramente documental da batalha de Canudos para fixar-se em problemas humanos e revelar a face trágica da nação brasileira.',
'e) Nos romances de Lima Barreto observa-se, além da crítica social, a crítica ao academicismo e à linguagem empolada e vazia dos parnasianos, traço que revela a postura moderna do escritor.',
'B) Algumas correntes de vanguarda do início do século XX, como o Futurismo e o Cubismo, exerceram grande influência sobre nossos escritores pré-modernistas, sobretudo na poesia.',
'As vanguardas europeias influenciaram sobremaneira a primeira fase do Modernismo brasileiro, principalmente o Expressionismo, o Cubismo, o Futurismo, o Dadaísmo e o Surrealismo.',
'https://www.youtube.com/watch?v=iZ_OrvvJbKY'),

(4,1,1,'','São todas características do Pré-Modernismo, exceto:',
'a) É considerada literatura pré-modernista tudo o que, nas primeiras décadas do século XX, problematiza a realidade social e cultural do Brasil.',
'b) A busca por uma linguagem mais simples e coloquial é uma das preocupações dos escritores pré-modernistas, especialmente de Lima Barreto.',
'c) O período pré-modernista foi marcado pela convivência entre várias tendências artísticas, ocasionando uma espécie de sincretismo cultural.',
'd) O Pré-Modernismo sobrepôs-se ao Parnasianismo, escola literária vigente em meados do século XX, gozando de amplo prestígio entre as camadas mais cultas da sociedade.',
'',
'D) O Pré-Modernismo sobrepôs-se ao Parnasianismo, escola literária vigente em meados do século XX, gozando de amplo prestígio entre as camadas mais cultas da sociedade.',
'Uma das principais características do período pré-modernista foi a convivência entre diferentes estéticas literárias, ocasionando aquilo que chamamos de sincretismo cultural. Portanto, não houve qualquer tipo de sobreposição a qualquer outra escola literária em vigência naquele período, como o Parnasianismo, mas sim uma convivência entre diferentes estilos.',
'https://www.youtube.com/watch?v=iZ_OrvvJbKY'),

(11,1,2,'','Iria morrer, quem sabe naquela noite mesmo? E que tinha ele feito de sua vida? nada. Levara toda ela atrás da miragem de estudar a pátria, por amá-la e querê-la muito bem, no intuito de contribuir para a sua felicidade e prosperidade.
Gastara a sua mocidade nisso, a sua virilidade também; e, agora que estava na velhice, como ela o recompensava, como ela o premiava, como ela o condenava? matando-o.
E o que não deixara de ver, de gozar, de fruir, na sua vida? Tudo. Não brincara, não pandegara, não amara – todo esse lado da existência que parece fugir um pouco à sua tristeza necessária, ele não vira, ele não provara, ele não experimentara.
Desde dezoito anos que o tal patriotismo lhe absorvia e por ele fizera a tolice de estudar inutilidades. Que lhe importavam os rios? Eram grandes? Pois se fossem... Em que lhe contribuiria para a felicidade saber o nome dos heróis do Brasil?
Em nada... O importante é que ele tivesse sido feliz. Foi? Não.
Lembrou-se das suas causas de tupi, do folclore, das suas tentativas agrícolas
... Restava disto tudo em sua alma uma sofisticação? Nenhuma! Nenhuma!

(Lima Barreto)

As obras do autor desse trecho integram o período literário chamado Pré-Modernismo.
Tal designação para este período se justifica, porque ele:',

'a) desenvolve temas do nacionalismo e se liga às vanguardas europeias.',
'b) engloba toda a produção literária que se fez antes do Modernismo.',
'c) antecipa temática e formalmente as manifestações modernistas.',
'd) se preocupa com o estudo das raças e das culturas formadoras do nordestino brasileiro.',
'e) prepara pela irreverência de sua linguagem as conquistas estilísticas do Modernismo.',
'C) antecipa temática e formalmente as manifestações modernistas.',
'Por seu estilo coloquial, despojado e fluente, avesso aos maneirismos linguísticos e excessos próprios do parnasianismo, Lima Barreto antecipou elementos literários que posteriormente seriam encontrados no Modernismo.',
'https://www.youtube.com/watch?v=NsZRQKOKgGk'),

(12,3,2,'','De domingo
— Outrossim?
— O quê?
— O que o quê?
— O que você disse.
— Outrossim?
— É.
— O que que tem?
— Nada. Só achei engraçado.
— Não vejo a graça.
— Você vai concordar que não é uma palavra de todos os dias.
— Ah, não é. Aliás, eu só uso domingo.
— Se bem que parece uma palavra de segunda-feira.
— Não. Palavra de segunda-feira é "óbice".
— "Ônus".
— "Ônus" também. "Desiderato". "Resquício".
— "Resquício" é de domingo.
— Não, não. Segunda. No máximo terça.
— Mas "outrossim", francamente...
— Qual o problema?
— Retira o "outrossim".
— Não retiro. É uma ótima palavra. Aliás, é uma palavra difícil de usar. Não é qualquer um que usa "outrossim".

(VERISSIMO, L. F. Comédias da vida privada. Porto Alegre: L&PM, 1996)

No texto, há uma discussão sobre o uso de algumas palavras da língua portuguesa. Esse uso promove o(a)',

'a) marcação temporal, evidenciada pela presença de palavras indicativas dos dias da semana.',
'b) tom humorístico, ocasionado pela ocorrência de palavras empregadas em contextos formais.',
'c) caracterização da identidade linguística dos interlocutores, percebida pela recorrência de palavras regionais.',
'd) distanciamento entre os interlocutores, provocado pelo emprego de palavras com significados pouco conhecidos.',
'e) inadequação vocabular, demonstrada pela seleção de palavras desconhecidas por parte de um dos interlocutores do diálogo.',
'B) tom humorístico, ocasionado pela ocorrência de palavras empregadas em contextos formais.',
'O texto gira em torno de uma conversa informal, em que se discute o uso de palavras utilizadas em contextos formais.
O humor decorre justamente desse contraste das palavras que são usadas segundo o campo de atuação — situações formais e informais, que em linguística é definida como variação situacional ou diafásica. ',
'https://www.youtube.com/watch?v=omB93c3MJnA'),

(13,4,1,'','Dê a função sintática do termo destacado em: “Depressa esqueci o Quincas Borba”.',
'a) objeto direto.',
'b) sujeito.',
'c) agente da passiva.',
'd) adjunto adverbial.',
'e) aposto.',
'D) adjunto adverbial.',
'O termo “depressa” na frase “Depressa esqueci o Quincas Borba” é classificado sintaticamente como ADJUNTO ADVERBIAL,
pois está se referindo ao verbo “esquecer” acrescentando a ele uma circunstância de modo.',
'https://professora.adrianafigueiredocursos.com.br/blog/como-fazer-analise-sintatica/'),

(14,
3,
3,
'',
'Qual o macete de ‘Macetando’?
Macetar, verbo transitivo: “golpear (alguém ou algo) com maceta ou macete, um martelo de cabo curto”. A definição está nos dicionários, mas o carnaval, como de praxe, mascarou o significado a seu bel-prazer. O coro da multidão que acompanhou Ivete Sangalo na abertura da folia de Salvador comprova que essa é a época ideal para enriquecer o vocabulário. Música gravada pela cantora baiana com participação de Ludmilla, “Macetando” despontou como hit nacional ao encher a boca do povo com o refrão-chiclete: “Ah, bebê, é a Veveta que tá no comando / Macetando, macetando, macetando...”.
(Adaptado de CUNHA, G. Qual o macete de ‘macetando’? O Globo (versão online), 10/02/2024.)

Na letra da música em questão, um dos aspectos que contribuem para o mascaramento do significado de macetar é ',
'a) a ocultação do sujeito do verbo.',
'b) o uso repetido do verbo no gerúndio.',
'c) o processo de adjetivação do verbo.',
'd) a ausência de complemento para o verbo.',
'',
'D) a ausência de complemento para o verbo.',
'O verbo “macetar”, segundo a norma-padrão, é transitivo direto e exige um complemento para que seu sentido fique completo. Na música analisada, o uso de “macetando” sem indicar o que ou quem está sendo “macetado” provoca um mascaramento semântico, deixando a interpretação indefinida e ambígua. Por isso, a alternativa correta é a D, pois a ausência do objeto direto compromete a clareza do verbo. As demais alternativas estão incorretas porque o sujeito está explícito, o gerúndio apenas indica continuidade da ação e não ocorre adjetivação do verbo. Esse tipo de construção é comum em músicas e propagandas justamente por abrir espaço para múltiplas interpretações.',
'https://www.todamateria.com.br/transitividade-verbal/'),
(15,
4,
2,
'',
'01 Pesquisadores alertam que comportamentos podem
02 levar a doenças crônicas não transmissíveis.
03 Mais de 80% dos adolescentes têm dois ou mais
04 fatores de risco que podem levar a doenças crônicas
05 não transmissíveis (DCNTs). O alerta é maior para os
06 de 16 e 17 anos, principalmente da região Sudeste. É
07 o que mostra trabalho feito por pesquisadores das
08 universidades federais de Minas (UFMG) e de São
09 Paulo (Unifesp).
10 O estudo foi conduzido por profissionais da Escola de
11 Enfermagem e da Faculdade de Medicina da UFMG e
12 da Escola Paulista de Enfermagem da Unifesp. O
13 grupo analisou dados da Pesquisa Nacional de Saúde
14 do Escolar (PeNSE), com a participação de 121 mil
15 jovens, de 13 a 17 anos.
16 Segundo os pesquisadores, o comportamento que
17 mais preocupa é a falta de atividade física, relatada
18 por 71,5% dos adolescentes. Na sequência, a
19 ingestão irregular de frutas e vegetais (58,4%),
20 sedentarismo (54,1%), consumo regular de
21 guloseimas (32,9%), consumo de bebidas alcoólicas
22 (28,1%), consumo regular de refrigerantes (17,2%) e
23 tabagismo (6,8%).
24 Conforme a residente pós-doutoral da Escola de
25 Enfermagem da UFMG, Alanna Gomes da Silva, a
26 prevalência de fatores de risco escancara a
27 necessidade de intervenções imediatas.
28 [...] Há uma necessidade urgente de abordagens
29 dinâmicas e proativas que capacitem os
30 adolescentes a assumir a corresponsabilidade por
31 sua saúde. Ao mesmo tempo, a implementação de
32 políticas intersetoriais é crucial para
33 promover melhores condições de vida e saúde[..],
34 afirmou ela, que é a primeira autora da pesquisa.
35 Alanna Silva reforça que as DCNTs contribuem para o
36 aumento das desigualdades sociais, incapacidade,
37 hospitalização e redução da qualidade de vida. No
38 Brasil, essas doenças representam 75% da
39 mortalidade geral.
40 A pesquisa cita ainda a preocupação com o uso
41 crescente de produtos alternativos de tabaco, como
42 narguilé e cigarros eletrônicos entre os jovens.
43 "O cenário social, econômico e cultural diversificado
44 em todas as regiões do Brasil desempenha um papel
45 fundamental na formação de comportamentos de
46 saúde, os comportamentos adquiridos durante a
47 adolescência tendem a se acumular e permanecer
48 durante a vida adulta, aumentando o risco de
49 desenvolverem várias doenças. Consequentemente,
50 compreender e abordar os comportamentos de risco
51 durante a adolescência são cruciais para melhorar os
52 resultados de saúde a longo prazo e reduzir a carga
53 de doenças na idade adulta".

Do HOJE EM DIA - portal@hojeemdia.com.br em 18/07/2024 . Adaptado.
Assinale com V ou F conforme seja verdadeiro ou falso o que se afirma a seguir.

( ) Em: 81% dos adolescentes têm dois ou mais fatores de risco para saúde [...] (título), o verbo destacado concorda com o numeral.
( ) Em:Há uma necessidade urgente de abordagens dinâmicas e proativas que capacitem os adolescentes a assumir a corresponsabilidade por sua saúde. (linhas 28-31), o termo destacado se refere a toda a população.
( ) No trecho: É o que mostra trabalho feito por pesquisadores das universidades federais de Minas (UFMG) e de São Paulo (Unifesp). (linhas 06-09), entende-se, pela construção sintática, que há mais de uma universidade federal em cada um dos estados mencionados, Minas e São Paulo.

A sequência correta, de cima para baixo, é',
'a) F, F, V.',
'b) V, F, F.',
'c) V, V, V.',
'd) F, V, F.',
'',
'B) V, F, F.',
'A alternativa correta é a B) V, F, F. A primeira afirmativa é verdadeira porque, no título, o verbo “têm” concorda com o núcleo do sujeito expresso pelo numeral “81% dos adolescentes”, indicando pluralidade. A segunda é falsa, pois o trecho destacado refere-se especificamente aos adolescentes, e não a toda a população. Já a terceira também é falsa porque a construção “universidades federais de Minas e de São Paulo” apenas identifica as instituições UFMG e Unifesp, sem indicar a existência de várias universidades federais em cada estado. A questão exige atenção à concordância verbal, à referenciação pronominal e aos efeitos de sentido produzidos pela estrutura sintática do texto.',
'https://www.todamateria.com.br/concordancia-verbal/'), (16,
2,
2,
'',
'Considerando as especificidades das estéticas romântica e realista e suas consequências na caracterização dos personagens, bem como na configuração e na posição dos narradores, associe os títulos dos romances e seus respectivos autores aos trechos correspondentes.
1. Memórias de um sargento de milícias, Manuel Antônio de Almeida
2. Memórias póstumas de Brás Cubas, Machado de Assis
3. O crime do padre Amaro, Eça de Queirós
( ) “Cresci; e nisso é que a família não interveio; cresci naturalmente, como crescem as magnólias e os gatos. Talvez os gatos são menos matreiros, e, com certeza, as magnólias são menos inquietas do que eu era na minha infância. [...] Desde os cinco anos merecera eu a alcunha de ‘menino diabo’; e verdadeiramente não era outra coisa; fui dos mais malignos do meu tempo, arguto, indiscreto, traquinas e voluntarioso.”
( ) “Tornou-se muito medroso. Dormia com lamparina, ao pé de uma ama velha. As criadas de resto feminizavam-no; achavam-no bonito, aninhavam-no no meio delas, beijocavam-no, faziam-lhe cócegas, e ele rolava por entre as saias, em contato com os corpos, com gritinhos de contentamento. Às vezes, quando a senhora marquesa saía, vestiam-no de mulher, entre grandes risadas; ele abandonava-se, meio nu, com os seus modos lânguidos, os olhos quebrados, uma roseta escarlate nas faces.”
( ) “Passemos por alto sobre os anos que decorreram desde o nascimento e batizado do nosso memorando, e vamos encontrá-lo já na idade de sete anos. Digamos unicamente que durante todo este tempo o menino não desmentiu aquilo que anunciara desde que nasceu: atormentava a vizinhança com um choro sempre em oitava alta; era colérico; tinha ojeriza particular à madrinha, a quem não podia encarar, e era estranhão até não poder mais.”
',
'a)1 – 2 – 3',
'b)1 – 3 – 2',
'c)2 – 3 – 1',
'd)3 – 1 – 2',
'',
'C) 2-3-1',
'A questão aborda principalmente as diferenças entre Romantismo e Realismo, mas a alternativa correta depende da identificação das características literárias de cada obra. O terceiro trecho, de Memórias de um Sargento de Milícias, aproxima-se do Romantismo urbano brasileiro por apresentar linguagem mais leve, narrativa coloquial e um personagem descrito de forma bem-humorada. Já os outros dois trechos pertencem ao Realismo, marcado pela análise psicológica, pela crítica social e pelas descrições mais objetivas dos personagens. Assim, a sequência correta é C) 2 – 3 – 1, pois relaciona corretamente cada fragmento às obras e aos estilos literários correspondentes.',
'https://www.todamateria.com.br/romantismo/'),
(17,
2,
2,
'',
'O texto a seguir é um excerto da obra Iracema, do escritor do Romantismo brasileiro José de Alencar.
[...] Iracema saiu do banho: o aljôfar d’água ainda a roreja, como à doce mangaba que corou em manhã de chuva. Enquanto repousa, empluma das penas do gará as flechas de seu arco, e concerta com o sabiá da mata, pousado no galho próximo, o canto agreste. A graciosa ará, sua companheira e amiga, brinca junto dela. Às vezes sobe aos ramos da árvore e de lá chama a virgem pelo nome; outras remexe o uru de palha matizada, onde traz a selvagem seus perfumes, os alvos fios do crautá, as agulhas da juçara com que tece a renda, e as tintas de que matiza o algodão. Rumor suspeito quebra a doce harmonia da sesta. Ergue a virgem os olhos, que o sol não deslumbra; sua vista perturba-se. Diante dela e todo a contemplá-la está um guerreiro estranho, se é guerreiro e não algum mau espírito da floresta. Tem nas faces o branco das areias que bordam o mar; nos olhos o azul triste das águas profundas. Ignotas armas e tecidos ignotos cobrem-lhe o corpo. [...]
ALENCAR, José de. Iracema. São Paulo: Ática, 2004.
Considerando esse excerto da obra e o contexto de toda a narrativa, assim como as características do Romantismo, analise as assertivas e assinale a alternativa correta.
I. Iracema é uma obra romântica, exercendo, portanto, a função de literatura crítica, denunciando a desumanidade e o apagamento cultural dos nativos implicados no processo de colonização.
II. A representação da natureza no contexto do Romantismo ocorre de maneira idealizada, ressaltando as belezas do Brasil, o que indica a presença de um nacionalismo ufanista na obra.
III. O protagonismo feminino verificado em Iracema visa à representação da mulher como figura emancipada, dona de seu destino, surgindo heroínas independentes do poder masculino.
IV. A linguagem é um aspecto fundamental no Romantismo, de modo que, embora o texto de Iracema seja em prosa, observam-se marcas líricas, com aguçado tom poético, na construção da narrativa.
V. Em Iracema, o colono surge como herói da narrativa, sendo o par romântico da nativa, reforçando o discurso de harmonia entre os colonos e os indígenas.
',
'a)Apenas II e V estão corretas',
'b)Apenas II, IV e V estão corretas.',
'c)Apenas III e V estão incorretas.',
'd)Apenas I está incorreta.',
'',
'B) Apenas II, IV e V estão corretas.',
'A alternativa correta é a B) Apenas II, IV e V estão corretas. Em Iracema, de José de Alencar, aparecem diversas características marcantes do Romantismo brasileiro, especialmente do indianismo. A afirmativa II está correta porque a natureza é descrita de forma idealizada e exuberante, valorizando a paisagem brasileira e reforçando o nacionalismo romântico. A IV também é verdadeira, já que a obra apresenta forte lirismo e linguagem poética, mesmo sendo escrita em prosa, criando imagens delicadas e sensoriais. A V está correta porque a narrativa idealiza a relação entre colonizador e indígena, apresentando-a como harmoniosa. Já a I é incorreta, pois o romance não tem caráter crítico em relação à colonização; ao contrário, tende à idealização desse processo. A III também está errada porque, embora Iracema seja protagonista, ela não representa uma figura emancipada nos moldes modernos, permanecendo ligada aos valores afetivos e amorosos típicos da idealização feminina romântica.
', 'https://www.todamateria.com.br/iracema/'),
(18,
1,
3,
'',
'Fragmento de Triste fim de Policarpo Quaresma“Policarpo era patriota. Desde moço, aí pelos vinte anos, o amor da Pátria tomou-o todo inteiro. Não fora o amor comum, palrador e vazio; fora um sentimento sério, grave e absorvente. ( … ) o que o patriotismo o fez pensar, foi num conhecimento inteiro de Brasil. ( … ) Não se sabia bem onde nascera, mas não fora decerto em São Paulo, nem no Rio Grande do Sul, nem no Pará. Errava quem quisesse encontrar nele qualquer regionalismo: Quaresma era antes de tudo brasileiro.”
(BARRETO, Lima. “Triste fim de Policarpo Quaresma”. São Paulo: Scipione, 1997.)
Este fragmento de “Triste Fim de Policarpo Quaresma” ilustra uma das características mais marcantes do Pré-Modernismo que é o:',
'a) Desejo de compreender a complexa realidade nacional',
'b) Nacionalismo ufanista e exagerado, herdado do Romantismo',
'c) Resgate de padrões estéticos e metafísicos do Simbolismo',
'd) Nacionalismo utópico e exagerado, herdado do Parnasianismo',
'e) Subjetivismo poético, tão bem representado pelo protagonista',
'A) Desejo de compreender a complexa realidade nacional.',
'No trecho da obra de Lima Barreto, devemos depreender o caráter nacionalista de seu personagem e observar a dificuldade de “enquadrá-lo” em uma categoria a partir de aspectos regionais, neste sentido, o autor visa avaliar o que é ser brasileiro, o que confirma a letra A. As alternativas B, C, D e E estão incorretas, pois embora o pré-modernismo seja um período de transição entre movimentos ao final do século XIX e a escola modernista, não apresenta traços românticos e, no trecho em destaque, não há relação com o campo da transcendência, muito abordado no Simbolismo. Além disso, na letra D, o movimento Parnasiano se desvincula de referências do contexto social e histórico, sendo um movimento mais voltado para a própria arte e, na letra E, o trecho não apresenta uma linguagem subjetivada.',
'https://brasilescola.uol.com.br/literatura/triste-fim-policarpo-quaresma.htm'), (19,
3,
1,
'',
'Quaresma despiu-se, lavou-se, enfiou a roupa de casa, veio para a biblioteca, sentou-se a uma cadeira de balanço, descansando. Estava num apostento vasto, e todo ele era forrado de estantes de ferro. Havia perto de dez, com quatro prateleiras, fora as pequenas com os livros de maior tomo. Quem examinasse vagarosamente aquela grande coleção de livros havia de espantar-se ao perceber o expírito que presidia a sua reunião. Na ficção, havia unicamente autores nacionais ou tidos como tais: o Bento Teixeira, da Prosopopeia; o Gregório de Matos, o Basílio da Gama, o Santa Rita Durão, o José de Alencar (todo), o Macedo, o Gonçalves Dias (todo), além de muitos outros.
BARRETO, L. Triste fim de Policarpo Quaresma. Rio de Janeiro: Mediafashion, 2008

No texto, o uso do artigo definido anteposto aos nomes próprios dos escritores brasileiros',
'a) demonstra a familiaridade e o conhecimento que o personagem tem dos autores nacionais e de suas obras.',
'b) consiste em um regionalismo que tem a função de caracterizar a fala pitoresca do personagem principal.',
'c) é uma marca da linguagem culta cuja função é enfatizar o gosto do personagem pela literatura brasileira.',
'd) constitui um recurso estilístico do narrador para mostrar que o personagem vem de uma classe social inferior.',
'e) indica o tom depreciativo com o qual o narrador se refere aos autores nacionais, reforçado pela expressão “tidos como tais”.',
'A) demonstra a familiaridade e o conhecimento que o personagem tem dos autores nacionais e de suas obras.',
'A alternativa A é a correta porque o major Policarpo Quaresma é um personagem extremamente ufanista, ou seja, valoriza de forma intensa a cultura e os costumes brasileiros. Por isso, a exaltação da cultura literária nacional combina com sua personalidade patriótica. A alternativa B está incorreta porque não há foco regionalismo na obra, já que a narrativa se passa no Rio de Janeiro e apresenta uma crítica social mais ampla. A C está errada porque apenas o uso de artigo definido não basta para caracterizar uma linguagem culta. A D está incorreta porque o texto não fala sobre a origem do personagem. Já a E está errada porque o tom não é depreciativo, mas elogioso em relação ao major Quaresma.',
'https://brasilescola.uol.com.br/gramatica/artigo'), (20,
1,
1,
'',
'Ao mesmo tempo em que narram fatos, os narradores de Casa de Pensão e Clara dos Anjos também assumem postura intrusa e opinativa: eles interrompem a narração de acontecimentos e inserem seus comentários e opiniões, apresentando análises sociológicas ou psicológicas de acontecimentos, ambientes e personagens. Nas alternativas abaixo, transcritos trechos dos dois romances. Assinale a alternativa em que se observa tal atitude intrusa e opinativa do narrador no romance de Aluísio Azevedo.',
'a) “Por outro lado, as mulatas folgavam em tê-lo perto de si, achavam-no vivo e atilado, provocavam-lhe ditos de graça, mexiam com ele, faziam-lhe perguntas maliciosas, só para ‘ver o que o demônio do menino respondia’. E logo que Amâncio dava a réplica, piscando os olhos e mostrando a ponta da língua, caíam todas num ataque de riso, a olharem umas para as outras com intenção”.',
'b) “Muita vez chorou de ternura, mas sempre às escondidas; muita vez sentiu o coração saltar para o filho, mas sempre se conteve, receoso de cair no ridículo./ E não se lembrava, o imprudente, de que o amor de pai é bem ao contrário do amor de filho; não se lembrava de que aquele nasce e subsiste por si e que este precisa ser criado; que aquele é um princípio e que este é uma consequência; que um vem de dentro para fora e que o outro vem de fora para dentro”.',
'c) “O seu ideal na vida não era adquirir uma personalidade, não era ser ela, mesmo ao lado do pai ou do futuro marido. Era constituir a função do pai, enquanto solteira, e do marido, quando casada. Não imaginava as catástrofes imprevistas da vida, que nos empurram, às vezes, para onde nunca sonhamos ter de parar. Não via que, adquirida uma pequena profissão honesta e digna do seu sexo, auxiliaria seus pais e seu marido, quando casada fosse”.',
'd) “A casa da família do famoso violeiro não ficava nas ruas fronteiras à gare da Central; mas, numa transversal, cuidada, limpa e calçada a paralelepípedos. Nos subúrbios, há disso: ao lado de uma rua, quase oculta em seu cerrado matagal, topa-se uma catita, de ar urbano inteiramente. Indaga-se por que tal via pública mereceu tantos cuidados da edilidade, e os historiógrafos locais explicam: é porque nela, há anos, morou o deputado tal ou o ministro sicrano ou o intendente fulano”.',
'e) “O provinciano, muito desvigorizado com a moléstia, sentia perfeitamente que os lúbricos impulsos, que dantes lhe inspirava a graciosa rapariga, iam-se agora destecendo e dissipando à luz de um novo sentimento de gratidão e respeito. A primitiva Amélia desaparecia aos poucos, para dar lugar àquela extremosa criança, àquela irmãzinha venerável, que lhe enchia o quarto com o frescor balsâmico de sua virgindade e rociava-lhe o coração com a trêfega mimalhice de sua ternura”.',
'B) “Muita vez chorou de ternura, mas sempre às escondidas; muita vez sentiu o coração saltar para o filho, mas sempre se conteve, receoso de cair no ridículo./ E não se lembrava, o imprudente, de que o amor de pai é bem ao contrário do amor de filho; não se lembrava de que aquele nasce e subsiste por si e que este precisa ser criado; que aquele é um princípio e que este é uma consequência; que um vem de dentro para fora e que o outro vem de fora para dentro”.',
'A alternativa A está incorreta porque, embora o trecho pertença ao romance Casa de Pensão, o narrador apenas relata os acontecimentos de forma onisciente, sem apresentar julgamentos ou opiniões sobre os fatos narrados. A alternativa B é a correta, pois o narrador expressa claramente uma opinião sobre o comportamento de Vasconcelos, pai de Amâncio. Ao afirmar “E não se lembrava, o imprudente, de que o amor de pai é bem ao contrário do amor de filho”, o narrador faz uma crítica às atitudes do personagem e às consequências de sua omissão paterna. A alternativa C está incorreta porque o trecho citado pertence ao romance Clara dos Anjos, e não à obra mencionada na questão. A D está errada porque, nesse trecho de Clara dos Anjos, o narrador apenas descreve o espaço urbano que compõe o cenário da narrativa, sem emitir opiniões. Já a alternativa E está incorreta porque, em Casa de Pensão, o narrador revela os pensamentos e impulsos internos dos personagens, característica típica do narrador onisciente.',
'https://www.todamateria.com.br/tipos-de-narrador/'), (21,
3,
2,
'',
'Quanto ao conto Negrinha, de Monteiro Lobato, é correto afirmar que: ',
'a) O narrador adere à perspectiva de dona Inácia, fazendo com que o leitor enxergue a história guiado pela ótica dessa personagem e se torne cúmplice dos valores éticos apresentados no conto.',
'b) O modo como o narrador caracteriza o contexto histórico no conto permite concluir que Negrinha é escrava de dona Inácia e, portanto, está fadada a uma vida de humilhações.',
'c) A maneira como o narrador comenta as características atribuídas às personagens contrasta com as falas e as ações realizadas por elas, o que caracteriza um modo irônico de apresentação.',
'd) O narrador apresenta as falas e pensamentos das personagens de modo objetivo; assim, o leitor fica dispensado de elaborar um juízo crítico sobre as relações de poder entre as personagens.',
'',
'C) A maneira como o narrador comenta as características atribuídas às personagens contrasta com as falas e as ações realizadas por elas, o que caracteriza um modo irônico de apresentação.',
'A alternativa A está incorreta porque o narrador não reforça o moralismo da personagem; ao contrário, utiliza a ironia para denunciar sua falsa moralidade. A alternativa B está errada porque o trecho não apresenta informações suficientes para sustentar essa interpretação. A alternativa C é a correta, pois a ironia aparece em vários momentos da narrativa. Em Negrinha, por exemplo, D. Inácia é descrita como uma mulher bondosa e de boa fé, mas suas atitudes mostram o oposto, já que ela castiga cruelmente uma criança apenas para descontar seu mau humor. A alternativa D está incorreta porque o narrador não é totalmente objetivo. O uso da ironia revela subjetividade e crítica em relação às personagens e suas ações.',
'https://brasilescola.uol.com.br/literatura/negrinha'), (22,
4,
3,
'',
'TEXTO PARA A PRÓXIMA QUESTÃO:
A ameaça de uma bomba atômica está mais viva do que nunca. Os conflitos 5étnicos mataram quase 200 chineses só no mês de julho. Agora uma boa notícia: a paz mundial pode estar a caminho. Segundo estimativas de pesquisadores, o mundo está bem menos sangrento do que já foi. Cerca de 250 mil pessoas morrem por ano em consequência de algum conflito armado. É bem menos do que no século 20, que teve 800 mil mortes anuais em sua 2ª. metade e 3,8 milhões por ano até 1950.
O que aconteceu? O psicólogo Steven Pinker 6diz que o aumento do número de democracias ajudou. Assim como a nossa saúde1: como a expectativa de vida subiu, temos mais medo de 3arriscar o pescoço. 4Até a globalização teria contribuído2: um mundo mais integrado é um mundo mais tolerante, diz Pinker.

Revista Superinteressante


(Mackenzie 2010)  Os conflitos étnicos mataram quase 200 chineses só no mês de julho.

De acordo com a norma padrão, passando-se essa frase para a voz passiva analítica, a forma verbal correspondente será:',
'a) foram mortos',
'b) estavam sendo mortos',
'c) eram mortos.',
'd) matou-se',
'',
'A) foram mortos.',
'A frase na voz ativa tem o verbo “matar” conjugado no pretérito perfeito. Na passagem para a voz passiva analítica, forma-se uma locução verbal na qual o verbo “matar” (no particípio irregular) recebe um auxiliar (foram) também conjugado no pretérito perfeito do indicativo.',
'https://www.todamateria.com.br/adjunto-adverbial/'
), (23,
3,
3,
'',
'A respeito da linguagem utilizada nas falas do conto Negrinha, assinale a alternativa correta:',
'a) Usou-se uma variante da língua portuguesa específica da época e não mais presente na fala da atualidade',
'b) A norma-padrão da língua foi respeitada com o intuito de indicar a baixa escolarização das personagens',
'c) Utiliza-se uma variante linguística informal para reforçar a construção dos personagens',
'd) O vocabulário dos personagens indica uma limitação de conhecimento sobre Língua Portuguesa por parte do autor',
'',
'C) Utiliza-se uma variante linguística informal para reforçar a construção dos personagens',
'A alternativa C está correta porque, no conto Negrinha, o autor utiliza uma variante linguística informal nas falas das personagens para torná-las mais realistas e aproximar a linguagem da fala cotidiana. Essa escolha ajuda na construção dos personagens, revelando aspectos sociais, culturais e até o nível de instrução de cada um. Assim, a linguagem não é usada por falta de conhecimento da norma-padrão, mas de forma intencional, para dar mais naturalidade e verossimilhança à narrativa.',
'https://www.todamateria.com.br/variacoes-linguisticas/'), (24,
2,
2,
'',
'A escrava
– Admira-me —, disse uma senhora de sentimentos sinceramente abolicionistas —; faz-me até pasmar como se possa sentir, e expressar sentimentos escravocratas, no presente século, no século dezenove! A moral religiosa e a moral cívica aí se erguem, e falam bem alto esmagando a hidra que envenena a família no mais sagrado santuário seu, e desmoraliza, e avilta a nação inteira! Levantai os olhos ao Gólgota, ou percorrei-os em torno da sociedade, e dizei-me:
— Para que se deu em sacrifício, o Homem Deus, que ali exalou seu derradeiro alento? Ah! Então não era verdade que seu sangue era o resgate do homem! É então uma mentira abominável ter esse sangue comprado a liberdade!? E depois, olhai a sociedade… Não vedes o abutre que a corrói constantemente!… Não sentis a desmoralização que a enerva, o cancro que a destrói?
Por qualquer modo que encaremos a escravidão, ela é, e sempre será um grande mal. Dela a decadência do comércio; porque o comércio e a lavoura caminham de mãos dadas, e o escravo não pode fazer florescer a lavoura; porque o seu trabalho é forçado.
REIS, M. F. Úrsula outras obras. Brasília: Câmara dos Deputados, 2018.
Inscrito na estética romântica da literatura brasileira, o conto descortina aspectos da realidade nacional no século XIX ao:',
'a) revelar a imposição de crenças religiosas a pessoas escravizadas.',
'b) relacionar o declínio da produção agrícola e comercial a questões raciais.',
'c) apontar a hipocrisia do discurso conservador na defesa da escravidão.',
'd) sugerir práticas de violência física e moral em nome do progresso material.',
'e) ironizar o comportamento dos proprietários de terra na exploração do trabalho.',
'C) apontar a hipocrisia do discurso conservador na defesa da escravidão.',
'A alternativa correta é a C) apontar a hipocrisia do discurso conservador na defesa da escravidão. No trecho de Úrsula, de Maria Firmina dos Reis, a narradora critica fortemente a escravidão ao mostrar a contradição entre os valores cristãos e morais defendidos pela sociedade e a manutenção da exploração humana. O texto denuncia como o discurso conservador da época tentava justificar a escravidão mesmo diante de princípios religiosos de igualdade e liberdade. Apesar de estar inserida no Romantismo, a obra apresenta forte crítica social e abolicionista, revelando um olhar humanitário e questionador sobre a realidade brasileira do século XIX. As demais alternativas não correspondem ao foco central do fragmento, que está justamente na denúncia moral e ideológica da escravidão.',
'https://www.todamateria.com.br/maria-firmina-dos-reis/'), (25,
2,
3,
'',
'Atente para este fragmento do poeta romântico Gonçalves de Magalhães, no prefácio à sua obra Suspiros poéticos e saudades:
É um livro de poesias escritas segundo as impressões dos lugares; ora assentado entre as ruínas da antiga Roma, meditando sobre a sorte dos impérios; ora no cimo dos Alpes, a imaginação vagando no infinito; ora na gótica catedral, admirando a grandeza de Deus; (…) ora, enfim, refletindo sobre a sorte da Pátria, sobre as paixões dos homens, sobre o nada da vida.
Nesse fragmento incluem-se convicções românticas quanto à importância:',
'a) do progresso material e da evolução da ciência.',
'b) da religiosidade pagã e do realismo nas análises da sociedade.',
'c) da renúncia ao misticismo e do apego ao cotidiano.',
'd) do repúdio à barbárie e do otimismo da civilização ocidental.',
'e) dos valores nacionalistas e da fé cristã.',
'E) dos valores nacionalistas e da fé cristã.',
'A alternativa correta é a E) dos valores nacionalistas e da fé cristã. No fragmento de Suspiros Poéticos e Saudades, de Gonçalves de Magalhães, aparecem características centrais do Romantismo, como a valorização da espiritualidade, da emoção e do sentimento patriótico. As referências à “grandeza de Deus” revelam a forte presença da fé cristã, enquanto a reflexão sobre “a sorte da Pátria” evidencia o nacionalismo romântico, muito importante na construção da identidade cultural brasileira após a independência. As demais alternativas estão incorretas porque apresentam ideias mais ligadas ao Realismo ou ao pensamento científico, distantes da subjetividade, do espiritualismo e do idealismo característicos do Romantismo.',
'https://www.todamateria.com.br/primeira-geracao-romantica/'), (26,
2,
2,
'',
'Embora muitos dos nossos escritores do Romantismo tenham acreditado que suas obras constituíssem um mundo inteiramente original, sabe-se que nossa literatura romântica:',
'a) caracterizou-se pela timidez da imaginação pessoal, uma vez que os escritores tendiam a se expressar por meio de teses abstratas.',
'b) deveu muito aos princípios do Naturalismo, que sustentava a crença segundo a qual a realidade se impõe à linguagem que a duplica.',
'c) firmou-se sobre fortes traços universais que a norteavam, tais como a idealização da natureza e a obsessão pelos extremos do amor e da morte.',
'd) combateu, na poesia, os efeitos já deixados pela geração dos parnasianos, que os líricos românticos viam como artificiais e rasos.',
'e) rebateu, na sua prosa irônica, a convicção de autores nacionalistas, para quem o país recém-emancipado pedia forma própria de expressão.',
'C) firmou-se sobre fortes traços universais que a norteavam, tais como a idealização da natureza e a obsessão pelos extremos do amor e da morte.',
'A alternativa correta é a C) firmou-se sobre fortes traços universais que a norteavam, tais como a idealização da natureza e a obsessão pelos extremos do amor e da morte. Embora o Romantismo brasileiro buscasse construir uma identidade nacional própria, ele também herdou diversas características do movimento romântico europeu, como o sentimentalismo intenso, a valorização da imaginação, a idealização da natureza e os temas ligados ao sofrimento amoroso e à morte. Esses elementos aparecem com frequência na poesia e na prosa românticas, revelando que a literatura brasileira do período não era totalmente original, mas dialogava com tendências universais do Romantismo. As demais alternativas estão incorretas porque associam o movimento a características de escolas literárias posteriores, como o Naturalismo e o Parnasianismo, ou apresentam afirmações incompatíveis com a subjetividade e o idealismo românticos.',
'https://www.todamateria.com.br/caracteristicas-do-romantismo/'), (27,
3,
3,
'',
'Irerê, meu passarinho do sertão do Cariri,
Irerê, meu companheiro,
Cadê viola? Cadê meu bem? Cadê Maria?
Ai triste sorte a do violeiro cantadô!
Ah! Sem a viola em que cantava o seu amô,
Ah! Seu assobio é tua flauta de irerê:
Que tua flauta do sertão quando assobia,
Ah! A gente sofre sem querê!
Ah! Teu canto chega lá no fundo do sertão,
Ah! Como uma brisa amolecendo o coração,
Ah! Ah!
Irerê, solta teu canto!
Canta mais! Canta mais!
Prá alembrá o Cariri!
VILLA-LOBOS, H. Bachianas Brasileiras n. 5 para soprano e oito violoncelos (1938-1945). Disponível em: http://euterpe.blog.br. Acesso em: 23 abr. 2019.
Nesses versos, há uma exaltação ao sertão do Cariri em uma ambientação linguisticamente apoiada no(a)',
'a) uso recorrente de pronomes.',
'b) variedade popular da língua portuguesa.',
'c) referência ao conjunto da fauna nordestina.',
'd) exploração de instrumentos musicais eruditos.',
'e) predomínio de regionalismos lexicais nordestinos.',
'B) variedade popular da língua portuguesa.',
'A alternativa B está correta, pois a imagem do ambiente é percebida pelo uso de termos recorrentemente da variedade popular, principalmente a cotidiana pautada na oralidade, presente nos termos “cantadô”, “amô”, “prá”.',
'https://www.todamateria.com.br/linguagem-formal-e-informal/'), (28,
4,
2,
'',
'No modelo hegemônico, quase todo o treinamento é reservado para o desenvolvimento muscular, sobrando muito pouco tempo para a mobilidade, a flexibilidade, o treino restaurativo, o relaxamento e o treinamento cardiovascular. Na teoria, seria algo em torno de 70% para o fortalecimento, 20% para o cárdio e 10% para a flexibilidade e outros. Na prática, muitos alunos direcionam 100% do tempo para o fortalecimento.
    Como a prática cardiovascular é infinitamente mais significativa e determinante para a nossa saúde orgânica como um todo, podendo ser considerada o “coração” de um treinamento consciente e saudável, essa ordem deveria ser revista.
Nuno Cobra Jr. “Fitness não é saúde”. Uol. 06/05/2021. Adaptado.
Dentre as expressões destacadas, a que exerce a mesma função sintática do termo sublinhado em “o treino restaurativo, o relaxamento e o treinamento cardiovascular” é:',
'a) um atleta de seleção precisa de treinamento intenso.',
'b) o amor ao esporte é fundamental para o atleta.',
'c) a população incorpora radicalmente atitudes saudáveis.',
'd) muitas pessoas se beneficiam de alimentos verdes.',
'e) todo tipo de atividade física faz bem à saúde mental.',
'A) um atleta de seleção precisa de treinamento intenso.',
'Em “um atleta de seleção precisa de treinamento intenso”, a expressão “de seleção” é uma locução adjetiva que caracteriza o substantivo “atleta”. Assim, exerce a mesma função sintática do termo “restaurativo” (adjunto adnominal), pois especifica uma qualidade do nome.',
'https://www.todamateria.com.br/adjunto-adnominal/');


-- View
create or replace view filtragem as
select idq, nomea, nomet, instituicao, nomed, enunciado,
alt_a, alt_b, alt_c, alt_d, alt_e,
resposta, comentario, material, ano, imagem,
alt_a as alternativa_a, alt_b as alternativa_b, alt_c as alternativa_c,
alt_d as alternativa_d, alt_e as alternativa_e from area a
inner join tema t on a.ida = t.area
inner join questao q on t.idt = q.tema
inner join vestibular v on  q.vestibular = v.idv
left join dificuldade d on q.dificuldade = d.idd;

COMMIT;
