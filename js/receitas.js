// Ingredientes e receitas do Janta.
// ING: n nome, a artigo, p plural, g grupo, c é carne/peixe
const i = (n, a, g, p, c) => ({ n, a, g, p: p || n, c: !!c });
export const ING = {
  ovo: i('ovo', 'o', 'carne', 'ovos'), frango: i('frango', 'o', 'carne', '', 1), carne: i('bife', 'o', 'carne', 'bifes', 1), moida: i('carne moída', 'a', 'carne', '', 1), linguica: i('linguiça', 'a', 'carne', 'linguiças', 1), salsicha: i('salsicha', 'a', 'carne', 'salsichas', 1),
  bacon: i('bacon', 'o', 'carne', '', 1), presunto: i('presunto', 'o', 'carne', '', 1), atum: i('atum', 'o', 'carne', '', 1), sardinha: i('sardinha', 'a', 'carne', '', 1), peixe: i('peixe', 'o', 'carne', '', 1), camarao: i('camarão', 'o', 'carne', '', 1),
  queijo: i('queijo', 'o', 'frio'), parmesao: i('queijo ralado', 'o', 'frio'), leite: i('leite', 'o', 'frio'), creme: i('creme de leite', 'o', 'frio'), requeijao: i('requeijão', 'o', 'frio'), manteiga: i('manteiga', 'a', 'frio'),
  tomate: i('tomate', 'o', 'horta', 'tomates'), cebola: i('cebola', 'a', 'horta', 'cebolas'), alho: i('alho', 'o', 'horta'), batata: i('batata', 'a', 'horta', 'batatas'), cenoura: i('cenoura', 'a', 'horta', 'cenouras'), pimentao: i('pimentão', 'o', 'horta', 'pimentões'), abobrinha: i('abobrinha', 'a', 'horta', 'abobrinhas'), berinjela: i('berinjela', 'a', 'horta', 'berinjelas'), brocolis: i('brócolis', 'o', 'horta'), couve: i('couve', 'a', 'horta'), repolho: i('repolho', 'o', 'horta'), alface: i('alface', 'a', 'horta'), pepino: i('pepino', 'o', 'horta', 'pepinos'), milho: i('milho', 'o', 'horta'), ervilha: i('ervilha', 'a', 'horta'), cogumelo: i('cogumelo', 'o', 'horta', 'cogumelos'), abobora: i('abóbora', 'a', 'horta'), mandioca: i('mandioca', 'a', 'horta'), batatadoce: i('batata-doce', 'a', 'horta', 'batatas-doces'), espinafre: i('espinafre', 'o', 'horta'), cheiro: i('cheiro-verde', 'o', 'horta'), limao: i('limão', 'o', 'horta', 'limões'), banana: i('banana', 'a', 'horta', 'bananas'),
  arrozp: i('arroz pronto', 'o', 'armario'), feijao: i('feijão pronto', 'o', 'armario'), arroz: i('arroz cru', 'o', 'armario'), macarrao: i('macarrão', 'o', 'armario'), lamen: i('macarrão instantâneo', 'o', 'armario'), pao: i('pão francês', 'o', 'armario', 'pães franceses'), paoforma: i('pão de forma', 'o', 'armario'), molho: i('molho de tomate', 'o', 'armario'), tapioca: i('goma de tapioca', 'a', 'armario'), flocao: i('flocão de milho', 'o', 'armario'), farofa: i('farinha de mandioca', 'a', 'armario'), trigo: i('farinha de trigo', 'a', 'armario'), maionese: i('maionese', 'a', 'armario'), ketchup: i('ketchup', 'o', 'armario'), shoyu: i('shoyu', 'o', 'armario'), grao: i('grão-de-bico', 'o', 'armario'), lentilha: i('lentilha', 'a', 'armario'), azeitona: i('azeitona', 'a', 'armario', 'azeitonas'), aveia: i('aveia', 'a', 'armario'), batatapalha: i('batata palha', 'a', 'armario'),
};
export const GRUPOS = { frio: 'Geladeira', carne: 'Carnes e ovos', horta: 'Verduras e legumes', armario: 'Armário' };

// r(id, nome, minutos, porções, precisa, combina, ingredientes, passos, dica)
//   precisa: id obrigatório, ou lista de ids em que basta um
//   ingredientes: [quantidade, unidade, índice do precisa ou id, detalhe]
//   passos: texto, [texto, minutos no cronômetro] ou função que recebe os escolhidos e devolve um dos dois (nada = pula o passo)
//   {0} vira o ingrediente escolhido, com artigo; {0n}, sem artigo
const R = [];
const r = (id, n, min, por, precisa, combina, ing, passos, dica) => R.push({ id, n, min, por, precisa, combina, ing, passos, dica });

r('omelete', 'Omelete recheada', 10, 1, ['ovo', ['queijo', 'presunto', 'tomate', 'cogumelo', 'espinafre']], ['cheiro', 'cebola', 'manteiga'],
  [[3, '', 0], [1, 'punhado de', 1, 'picado'], [1, 'colher (sopa) de', 'manteiga', 'ou óleo']],
  ['Bata os ovos com uma pitada de sal, só até misturar clara e gema.', e => /cogumelo|espinafre/.test(e[1]) && ['Refogue {1} em um fio de óleo até murchar e reserve.', 3], 'Aqueça a frigideira em fogo médio com a manteiga.', ['Despeje os ovos. Vá puxando as bordas para o centro enquanto firma.', 2], ['Espalhe {1} em metade, dobre por cima e deixe terminar.', 1]], 'Fogo alto deixa o ovo borrachudo. Médio resolve.');
r('mexido', 'Ovo mexido cremoso no pão', 8, 1, ['ovo', ['pao', 'paoforma']], ['manteiga', 'requeijao', 'queijo', 'cheiro'],
  [[3, '', 0], [1, '', 1], [1, 'colher (sopa) de', 'manteiga', 'ou óleo']],
  ['Bata os ovos com uma pitada de sal.', 'Derreta a manteiga em fogo baixo.', ['Junte os ovos e mexa sem parar, raspando o fundo.', 3], 'Tire do fogo ainda úmido, ele termina com o calor da panela. Coloque no pão tostado.'], 'Uma colher de requeijão no final deixa ainda mais cremoso.');
r('mexidao', 'Mexidão de frigideira', 15, 2, ['arrozp', 'feijao', 'ovo', ['linguica', 'bacon', 'moida', 'carne']], ['couve', 'cebola', 'alho', 'cheiro', 'farofa'],
  [[2, 'xícaras de', 0], [1, 'xícara de', 1, 'com pouco caldo'], [2, '', 2], [150, 'g de', 3, 'em pedaços'], [2, 'dentes de', 'alho']],
  [e => [e[3] === 'carne' ? 'Corte {3} em tirinhas e frite até dourar bem.' : 'Frite {3} até dourar bem.', 6], ['Junte o alho e o que tiver de cebola e refogue.', 2], 'Empurre tudo para o canto, quebre os ovos no espaço livre e mexa até firmar.', ['Junte o arroz e o feijão, misture e deixe pegar um pouco no fundo.', 4]], 'Couve bem fininha entra no último minuto.');
r('arrozfrito', 'Arroz frito com ovo', 12, 2, ['arrozp', 'ovo', ['cenoura', 'ervilha', 'milho', 'repolho', 'pimentao', 'brocolis']], ['shoyu', 'alho', 'cebola', 'bacon', 'presunto', 'camarao'],
  [[2, 'xícaras de', 0, 'de ontem, bem solto'], [2, '', 1], [1, 'xícara de', 2, 'em cubinhos'], [2, 'colheres (sopa) de', 'shoyu', 'ou sal a gosto'], [2, 'dentes de', 'alho']],
  ['Faça os ovos mexidos com um fio de óleo e reserve.', ['Na mesma frigideira, em fogo alto, refogue o alho e {2}.', 3], ['Junte o arroz e espalhe, sem mexer muito, para tostar.', 4], 'Volte os ovos, regue com o shoyu e misture.'], 'Arroz gelado frita melhor que arroz quente.');
r('carreteiro', 'Arroz carreteiro', 35, 3, ['arroz', ['linguica', 'carne', 'bacon'], ['cebola', 'alho']], ['tomate', 'pimentao', 'cheiro'],
  [[1, 'xícara de', 0], [250, 'g de', 1, 'em cubinhos'], [1, '', 'cebola', 'picada'], [2, 'dentes de', 'alho'], [2, 'xícaras de', 'agua', 'quente']],
  [e => [e[1] === 'carne' ? 'Doure {1} em um fio de óleo, sem mexer muito.' : 'Frite {1} na própria gordura até dourar.', 8], ['Junte cebola, alho e tomate, se tiver.', 3], ['Entre com o arroz e mexa para envolver.', 2], ['Cubra com a água quente, prove o sal, tampe e baixe o fogo.', 15], ['Desligue e deixe tampado antes de soltar com o garfo.', 5]], 'O fundo dourado da panela é onde está o sabor. Raspe quando puser a água.');
r('alhooleo', 'Macarrão alho e óleo', 15, 2, ['macarrao', 'alho'], ['cheiro', 'parmesao', 'limao', 'brocolis'],
  [[200, 'g de', 0], [6, 'dentes de', 1, 'fatiados'], [5, 'colheres (sopa) de', 'oleo', 'ou azeite']],
  [['Cozinhe o macarrão em água com sal, 1 minuto a menos que o pacote manda. Guarde uma xícara da água.', 9], ['Enquanto isso, doure o alho no óleo em fogo baixo, sem queimar.', 4], 'Jogue o macarrão na frigideira com meia xícara da água guardada.', ['Mexa em fogo alto até o molho grudar na massa.', 2]], 'Alho queimado amarga tudo. Ficou marrom? Comece de novo.');
r('carbonara', 'Macarrão à carbonara', 20, 2, ['macarrao', 'ovo', ['bacon', 'presunto'], ['parmesao', 'queijo']], [],
  [[200, 'g de', 0], [2, '', 1], [120, 'g de', 2, 'em cubos'], [0.5, 'xícara de', 3]],
  ['Bata os ovos com {3}. Não ponha sal, o queijo já tem.', ['Cozinhe o macarrão em água com sal e guarde uma xícara da água.', 9], ['Doure {2} e desligue o fogo.', 6], 'Escorra a massa na frigideira ainda quente, com o fogo desligado.', 'Junte os ovos e mexa rápido, pingando a água guardada até virar um creme.'], 'O ovo cozinha só no calor da massa. Para criança, grávida ou idoso, volte ao fogo baixo até firmar.');
r('bolonhesa', 'Macarrão à bolonhesa', 30, 3, ['macarrao', 'moida', ['molho', 'tomate'], ['cebola', 'alho']], ['parmesao', 'cenoura'],
  [[300, 'g de', 0], [300, 'g de', 1], [1, 'sachê de', 2], [1, '', 'cebola', 'picada'], [2, 'dentes de', 'alho']],
  [['Doure a carne em fogo alto, sem mexer muito, até secar a água.', 7], ['Junte cebola, alho e sal.', 3], ['Entre com {2} e meia xícara de água. Fogo baixo.', 12], ['Cozinhe o macarrão em água com sal e misture direto no molho.', 9]], 'Uma pitada de açúcar corta a acidez do molho.');
r('macatum', 'Macarrão com atum e tomate', 18, 2, ['macarrao', ['atum', 'sardinha'], ['tomate', 'molho']], ['alho', 'azeitona', 'limao', 'cebola', 'cheiro'],
  [[200, 'g de', 0], [1, 'lata de', 1], [2, '', 2, 'picados'], [2, 'dentes de', 'alho']],
  [['Cozinhe o macarrão em água com sal.', 9], ['Refogue o alho em óleo e junte {2}.', 5], ['Escorra {1}, ponha na panela e aqueça sem desmanchar demais.', 2], 'Misture a massa e finalize com limão ou azeitona, se tiver.'], 'Atum e sardinha já vêm cozidos: é só aquecer.');
r('macfrango', 'Macarrão cremoso com frango', 30, 3, ['macarrao', 'frango', ['creme', 'requeijao']], ['alho', 'cebola', 'milho', 'queijo', 'brocolis', 'espinafre', 'cogumelo'],
  [[250, 'g de', 0], [300, 'g de', 1, 'em cubos'], [1, 'caixinha de', 2], [2, 'dentes de', 'alho']],
  [['Tempere o frango com sal e doure em fogo alto até não ter parte rosada por dentro.', 9], ['Junte o alho e o que tiver de cebola ou legume.', 3], ['Cozinhe o macarrão em água com sal e guarde meia xícara da água.', 9], ['Baixe o fogo, ponha {2} e a água guardada. Não deixe ferver.', 2], 'Misture a massa e sirva na hora.'], '');
r('estrofrango', 'Estrogonofe de frango', 30, 3, ['frango', 'creme', ['molho', 'ketchup', 'tomate'], ['cebola', 'alho']], ['cogumelo', 'batatapalha', 'arrozp', 'arroz', 'milho'],
  [[500, 'g de', 0, 'em cubos'], [1, 'caixinha de', 1], [0.5, 'xícara de', 2], [1, '', 'cebola', 'picada']],
  [['Tempere e doure o frango em fogo alto, em duas levas, até não ter parte rosada.', 10], ['Junte a cebola e refogue.', 3], ['Entre com {2} e meia xícara de água.', 6], ['Baixe o fogo e misture o creme de leite, sem ferver.', 2]], 'Uma colher de mostarda no molho muda o jogo.');
r('estrocarne', 'Estrogonofe de carne', 30, 3, ['carne', 'creme', ['molho', 'ketchup', 'tomate'], ['cebola', 'alho']], ['cogumelo', 'batatapalha', 'arrozp', 'arroz'],
  [[500, 'g de', 0, 'em tiras finas'], [1, 'caixinha de', 1], [0.5, 'xícara de', 2], [1, '', 'cebola', 'picada']],
  [['Seque bem a carne e doure em fogo alto, em duas levas, sem amontoar.', 6], ['Refogue a cebola no fundo que ficou.', 3], ['Junte {2} e meia xícara de água.', 5], ['Volte a carne, baixe o fogo e misture o creme de leite, sem ferver.', 2]], 'Carne molhada cozinha em vez de dourar. Papel-toalha resolve.');
r('frangolegumes', 'Frango salteado com legumes', 25, 2, ['frango', ['cenoura', 'abobrinha', 'brocolis', 'pimentao', 'repolho']], ['shoyu', 'alho', 'cebola', 'limao'],
  [[300, 'g de', 0, 'em tiras'], [2, 'xícaras de', 1, 'em tiras'], [2, 'colheres (sopa) de', 'shoyu', 'ou sal e limão'], [2, 'dentes de', 'alho']],
  [['Doure o frango em fogo alto até não ter parte rosada. Reserve.', 9], ['Na mesma frigideira, salteie {1} com o alho. Tem que ficar firme.', 5], ['Volte o frango, regue com o shoyu e misture.', 2]], 'Frigideira bem quente e legume no ponto: é isso que separa salteado de cozido.');
r('frangomilho', 'Frango cremoso com milho', 30, 3, ['frango', 'milho', ['requeijao', 'creme'], ['cebola', 'alho']], ['queijo', 'batatapalha', 'cheiro'],
  [[400, 'g de', 0, 'em cubos'], [1, 'lata de', 1], [0.5, 'xícara de', 2], [1, '', 'cebola', 'picada']],
  [['Doure o frango com sal até não ter parte rosada.', 10], ['Junte a cebola.', 3], 'Bata metade do milho com meia xícara de água e jogue na panela com o resto.', ['Deixe engrossar em fogo baixo.', 6], ['Misture {2} e desligue.', 1]], '');
r('frangolimao', 'Frango dourado no limão e alho', 25, 2, ['frango', 'limao', 'alho'], ['batata', 'cheiro', 'manteiga'],
  [[4, 'pedaços de', 0, '(filé ou coxa sem osso)'], [1, '', 1], [4, 'dentes de', 2]],
  ['Tempere o frango com sal, metade do limão e alho amassado.', ['Aqueça a frigideira com óleo e doure de um lado, sem mexer.', 7], ['Vire, tampe e termine até o suco sair transparente.', 8], ['Ponha o resto do alho e do limão, raspe o fundo e regue o frango.', 1]], 'Deixe descansar 3 minutos antes de cortar. Fica muito mais suculento.');
r('escondidinho', 'Escondidinho de carne moída', 45, 4, [['mandioca', 'batata', 'abobora', 'batatadoce'], 'moida', ['requeijao', 'queijo', 'leite', 'manteiga'], ['cebola', 'alho']], ['molho', 'tomate', 'cheiro'],
  [[600, 'g de', 0, 'em pedaços'], [400, 'g de', 1], [0.5, 'xícara de', 2], [1, '', 'cebola', 'picada']],
  [['Cozinhe {0} em água com sal até desmanchar no garfo.', 20], ['Enquanto isso, doure a carne e refogue com a cebola.', 10], 'Escorra e amasse {0} com {2} até virar purê.', 'Num refratário, ponha a carne embaixo e o purê por cima.', ['Leve ao forno bem quente ou à airfryer para dourar.', 12]], '');
r('picadinho', 'Carne moída com batata', 30, 3, ['moida', 'batata', ['cebola', 'alho']], ['tomate', 'molho', 'cheiro', 'ervilha', 'cenoura', 'azeitona'],
  [[400, 'g de', 0], [3, '', 1, 'em cubinhos'], [1, '', 'cebola', 'picada'], [2, 'dentes de', 'alho']],
  [['Doure a carne em fogo alto até secar a água.', 7], ['Refogue cebola e alho junto.', 3], ['Entre com a batata, sal e uma xícara de água. Tampe.', 15], ['Destampe e deixe o caldo engrossar.', 3]], 'Batata em cubo pequeno cozinha na metade do tempo.');
r('bife', 'Bife acebolado', 15, 2, ['carne', 'cebola'], ['alho', 'shoyu', 'limao', 'manteiga', 'arrozp', 'feijao'],
  [[2, '', 0], [2, '', 1, 'em rodelas']],
  ['Seque os bifes com papel e tempere só com sal, na hora.', ['Frigideira muito quente com um fio de óleo. Um lado sem mexer.', 2], ['Vire e termine. Tire e reserve.', 2], ['Na mesma frigideira, ponha a cebola com uma pitada de sal e 2 colheres de água.', 6], 'Jogue a cebola por cima do bife.'], 'Tire a carne da geladeira 15 minutos antes.');
r('hamburguer', 'Hambúrguer de frigideira', 20, 2, ['moida', ['pao', 'paoforma']], ['queijo', 'tomate', 'alface', 'cebola', 'bacon', 'maionese', 'ovo'],
  [[300, 'g de', 0], [2, '', 1]],
  ['Faça duas bolas com a carne, sem apertar demais, e achate. Ficam maiores que o pão, porque encolhem.', ['Frigideira bem quente. Sal só agora, por cima. Não mexa.', 4], ['Vire, ponha queijo, se tiver, e tampe. Cozinhe até não ter parte rosada.', 4], ['Toste o pão na gordura que ficou.', 1], 'Monte com o que tiver.'], 'Misturar sal na carne antes deixa o hambúrguer duro.');
r('hotdog', 'Cachorro-quente de panela', 20, 3, [['salsicha', 'linguica'], ['molho', 'tomate'], ['pao', 'paoforma']], ['milho', 'batatapalha', 'maionese', 'cebola', 'pimentao', 'queijo', 'ketchup'],
  [[6, '', 0], [1, 'sachê de', 1], [6, '', 2]],
  [['Refogue o que tiver de cebola e pimentão em óleo.', 4], e => e[0] === 'linguica' ? ['Fure {0} com o garfo e ponha na panela com {1} e uma xícara de água. Tampe até cozinhar por completo.', 20] : ['Junte {1}, meia xícara de água e {0}. Tampe.', 12], 'Abra o pão, ponha {0} com bastante molho e finalize com o que tiver.'], 'Pão tostado na frigideira segura melhor o molho.');
r('panqueca', 'Panqueca recheada', 45, 3, ['ovo', 'leite', 'trigo', ['moida', 'frango', 'queijo', 'presunto'], ['molho', 'tomate']], ['parmesao', 'cebola', 'alho'],
  [[1, '', 0], [1, 'xícara de', 1], [1, 'xícara de', 2], [300, 'g de', 3], [1, 'sachê de', 4]],
  [e => /queijo|presunto/.test(e[3]) ? 'Corte {3} em fatias finas pra rechear.' : ['Refogue {3} com sal até cozinhar por completo.', 12], 'Bata ovo, leite, farinha, uma colher de óleo e uma pitada de sal até ficar liso.', ['Unte a frigideira e faça discos finos, 1 minuto de cada lado.', 12], 'Recheie, enrole e arrume numa panela ou travessa.', e => [e[4] === 'tomate' ? 'Cozinhe {4} picado com um pouco de água até virar molho e jogue por cima.' : 'Cubra com {4} quente e deixe pegar gosto.', 8]], 'A primeira panqueca sempre sai feia. É assim mesmo.');
r('tapioca', 'Tapioca recheada', 10, 1, ['tapioca', ['queijo', 'ovo', 'presunto', 'frango', 'requeijao']], ['tomate', 'manteiga', 'cheiro'],
  [[4, 'colheres (sopa) de', 0], [2, 'fatias de', 1]],
  [e => e[1] === 'ovo' ? ['Faça {1} mexido e reserve.', 2] : e[1] === 'frango' && ['Aqueça {1} já desfiado em um fio de óleo e reserve.', 2], ['Espalhe a goma na frigideira fria, com uma pitada de sal, e ligue em fogo médio até unir.', 2], ['Vire, coloque {1} em metade e dobre.', 2]], 'Peneirar a goma direto na frigideira deixa a tapioca lisinha.');
r('crepioca', 'Crepioca', 10, 1, ['ovo', 'tapioca', ['queijo', 'requeijao', 'presunto', 'frango', 'atum']], ['tomate', 'cheiro'],
  [[1, '', 0], [2, 'colheres (sopa) de', 1], [2, 'fatias de', 2]],
  ['Bata o ovo com a goma e uma pitada de sal.', ['Despeje na frigideira untada, em fogo médio, até soltar do fundo.', 3], ['Vire, recheie com {2} e dobre.', 2]], '');
r('cuscuz', 'Cuscuz com ovo', 18, 2, ['flocao', 'ovo'], ['queijo', 'manteiga', 'linguica', 'leite', 'cebola'],
  [[1, 'xícara de', 0], [2, '', 1], [0.75, 'xícara de', 'agua']],
  [['Misture o flocão com a água e meia colher (chá) de sal. Deixe hidratar.', 10], ['Cozinhe na cuscuzeira, ou no micro-ondas numa tigela com pano úmido por cima, 3 minutos.', 8], 'Frite os ovos do seu jeito.', 'Solte o cuscuz com garfo e manteiga e sirva com o ovo por cima.'], 'Sem cuscuzeira? Peneira de metal sobre uma panela com água fervendo, tampada.');
r('sopa', 'Sopa de legumes com macarrão', 35, 4, [['batata', 'mandioca', 'abobora', 'batatadoce'], ['cenoura', 'abobrinha', 'repolho', 'couve'], ['macarrao', 'arroz'], ['cebola', 'alho']], ['frango', 'carne', 'tomate', 'cheiro', 'linguica'],
  [[2, 'xícaras de', 0, 'em cubos'], [2, 'xícaras de', 1, 'em cubos'], [1, 'punhado de', 2], [1, '', 'cebola', 'picada'], [1.5, 'litro de', 'agua']],
  [['Refogue a cebola em óleo. Se tiver carne, doure junto.', 5], ['Ponha {0}, {1}, a água e sal. Tampe.', 15], e => ['Junte {2} e cozinhe até ficar macio.', e[2] === 'arroz' ? 15 : 10], 'Amasse alguns pedaços na borda da panela para o caldo engrossar.'], '');
r('caldoverde', 'Caldo verde', 35, 4, ['batata', 'couve', ['linguica', 'bacon'], ['alho', 'cebola']], ['limao', 'pao'],
  [[5, '', 0, 'descascadas'], [1, 'maço de', 1, 'bem fininha'], [200, 'g de', 2, 'em rodelas'], [3, 'dentes de', 'alho'], [1.2, 'litro de', 'agua']],
  [['Cozinhe a batata na água com sal até desmanchar.', 18], ['Enquanto isso, frite {2} até dourar e refogue o alho na gordura.', 8], 'Bata a batata com a própria água, no liquidificador ou com garfo.', ['Volte ao fogo com {2}. Quando ferver, junte a couve.', 3]], 'Couve entra no fim para continuar verde.');
r('caldofeijao', 'Caldinho de feijão', 15, 2, ['feijao', ['bacon', 'linguica'], ['alho', 'cebola']], ['cheiro', 'couve', 'ovo', 'pao'],
  [[2, 'xícaras de', 0, 'com caldo'], [100, 'g de', 1, 'picado'], [2, 'dentes de', 'alho']],
  ['Bata o feijão com meia xícara de água.', ['Frite {1} até ficar crocante. Separe um pouco para o final.', 5], ['Refogue o alho na gordura e junte o feijão batido.', 6], 'Sirva com o crocante por cima.'], '');
r('canja', 'Canja rápida', 35, 3, ['frango', ['arroz', 'arrozp'], ['cenoura', 'batata'], ['alho', 'cebola']], ['cheiro', 'limao', 'milho'],
  [[300, 'g de', 0, 'em cubinhos'], [0.5, 'xícara de', 1], [1, '', 2, 'em cubinhos'], [2, 'dentes de', 'alho'], [1.5, 'litro de', 'agua']],
  [['Refogue alho e cebola e doure o frango.', 7], e => [e[1] === 'arrozp' ? 'Junte {2}, a água e sal e tampe em fogo baixo. Ponha {1} só nos últimos 5 minutos.' : 'Junte {2}, {1}, a água e sal. Tampe em fogo baixo.', 22], ['Prove o sal e deixe descansar.', 3]], 'Um fio de limão no prato levanta o sabor.');
r('cremeabobora', 'Creme de abóbora', 30, 3, ['abobora', ['cebola', 'alho']], ['creme', 'requeijao', 'bacon', 'queijo', 'frango', 'pao'],
  [[700, 'g de', 0, 'em cubos'], [1, '', 'cebola', 'picada'], [2, 'dentes de', 'alho'], [2, 'xícaras de', 'agua']],
  [['Refogue cebola e alho em óleo.', 3], ['Junte a abóbora, a água e sal. Tampe até ficar bem macia.', 18], 'Bata tudo até ficar liso.', ['Volte ao fogo e finalize com creme de leite ou requeijão, se tiver.', 3]], '');
r('saladagrao', 'Salada de grão-de-bico', 10, 2, ['grao', ['atum', 'sardinha', 'ovo', 'queijo'], ['tomate', 'cebola', 'pepino', 'pimentao', 'cenoura']], ['limao', 'cheiro', 'azeitona'],
  [[1, 'lata de', 0, 'escorrida e lavada'], [1, 'lata de', 1, 'escorrido'], [1, '', 2, 'em cubinhos'], [1, '', 'limao']],
  [e => e[1] === 'ovo' && ['Cozinhe os ovos em água fervendo e pique.', 10], 'Lave o grão-de-bico em água corrente e escorra bem.', 'Misture com {2} e {1}.', ['Tempere com limão, azeite e sal. Deixe pegar gosto.', 5]], 'Dura 2 dias na geladeira: já é o almoço de amanhã.');
r('saladabatata', 'Salada de batata com ovo', 30, 3, ['batata', 'ovo', 'maionese'], ['cenoura', 'atum', 'ervilha', 'azeitona', 'cheiro', 'cebola', 'milho'],
  [[4, '', 0, 'em cubos'], [3, '', 1], [3, 'colheres (sopa) de', 2]],
  [['Cozinhe a batata em água com sal até ficar macia, sem desmanchar.', 12], ['Cozinhe os ovos na mesma panela ou em outra.', 10], ['Escorra e espere esfriar. Maionese em batata quente derrete.', 8], 'Misture tudo com a maionese e prove o sal.'], 'Maionese fora da geladeira por no máximo 2 horas.');
r('peixelimao', 'Peixe na frigideira com limão', 20, 2, ['peixe', 'limao'], ['alho', 'manteiga', 'batata', 'cheiro', 'trigo'],
  [[2, 'filés de', 0], [1, '', 1]],
  ['Seque bem o peixe e tempere com sal e pouco limão.', ['Aqueça a frigideira com óleo e coloque o peixe. Não mexa.', 4], ['Vire com cuidado. Está pronto quando solta em lascas.', 3], 'Desligue, ponha manteiga e o resto do limão e regue.'], 'Peixe gruda quando está molhado ou a frigideira está fria.');
r('peixemolho', 'Peixe no molho de tomate', 30, 3, ['peixe', ['tomate', 'molho'], ['cebola', 'alho']], ['pimentao', 'cheiro', 'batata', 'limao'],
  [[4, 'filés de', 0], [3, '', 1, 'picados'], [1, '', 'cebola', 'em rodelas'], [2, 'dentes de', 'alho']],
  [['Refogue cebola, alho e pimentão, se tiver.', 5], ['Junte {1}, sal e meia xícara de água.', 8], ['Acomode o peixe no molho, tampe e não mexa.', 9], 'Finalize com cheiro-verde e um fio de azeite.'], '');
r('camarao', 'Camarão alho e óleo', 12, 2, ['camarao', 'alho'], ['limao', 'cheiro', 'macarrao', 'arrozp', 'manteiga'],
  [[300, 'g de', 0, 'limpo e seco'], [5, 'dentes de', 1, 'fatiados']],
  [['Doure o alho no óleo em fogo baixo e retire.', 3], ['Suba o fogo e ponha o camarão numa camada só.', 2], ['Vire. Ficou rosa e curvado, está pronto.', 1], 'Volte o alho, esprema limão e sirva.'], 'Passou de 3 minutos, vira borracha.');
r('arrozcremoso', 'Arroz cremoso de queijo', 15, 2, ['arrozp', ['requeijao', 'creme'], ['queijo', 'parmesao']], ['frango', 'brocolis', 'milho', 'presunto', 'cogumelo', 'alho', 'ervilha'],
  [[2, 'xícaras de', 0], [0.5, 'xícara de', 1], [0.5, 'xícara de', 2], [0.25, 'xícara de', 'leite', 'ou água']],
  [['Refogue alho, presunto ou legume, o que tiver, em um fio de óleo.', 4], ['Junte o arroz com um pouco de leite ou água para soltar.', 2], ['Misture {1} e {2} até ficar cremoso.', 3]], 'Sirva na hora: ele engrossa enquanto esfria.');
r('arrozcavalo', 'Arroz temperado a cavalo', 12, 2, ['arrozp', 'ovo', ['alho', 'cebola'], ['tomate', 'queijo', 'cheiro', 'manteiga']], ['bacon', 'milho', 'ervilha', 'cenoura', 'couve'],
  [[2, 'xícaras de', 0], [2, '', 1], [3, 'dentes de', 'alho'], [1, 'punhado de', 3, 'picado']],
  [['Doure o alho ou a cebola em um fio de óleo.', 2], ['Junte o arroz e deixe tostar um pouco antes de mexer.', 4], 'Desligue e misture {3}.', ['Frite os ovos com a borda crocante e sirva por cima.', 3]], 'Gema mole vira o molho do arroz.');
r('arrozbrocolis', 'Arroz com brócolis e ovo frito', 20, 2, ['arrozp', 'brocolis', 'alho'], ['ovo', 'queijo', 'bacon'],
  [[2, 'xícaras de', 0], [2, 'xícaras de', 1, 'em buquês pequenos'], [4, 'dentes de', 2, 'picados'], [2, '', 'ovo']],
  [['Cozinhe o brócolis em água fervendo com sal e escorra.', 3], ['Doure o alho no óleo.', 2], ['Junte o brócolis e o arroz e misture.', 4], ['Frite os ovos e sirva por cima.', 3]], '');
r('farofa', 'Farofa de ovo com bacon', 15, 3, ['farofa', 'ovo', ['bacon', 'linguica', 'manteiga'], ['cebola', 'alho']], ['couve', 'cheiro', 'banana', 'azeitona'],
  [[1.5, 'xícara de', 0], [3, '', 1], [100, 'g de', 2, 'picado'], [1, '', 'cebola', 'picada']],
  [e => e[2] === 'manteiga' ? ['Derreta {2} em fogo baixo, sem queimar.', 1] : ['Frite {2} até dourar.', 5], ['Refogue a cebola na gordura.', 2], 'Junte os ovos e mexa até ficarem em pedaços.', ['Baixe o fogo, ponha a farinha aos poucos e mexa até ficar dourada.', 4]], 'Vira janta com arroz, feijão e salada.');
r('tropeiro', 'Feijão tropeiro rápido', 25, 4, ['feijao', 'farofa', ['linguica', 'bacon'], 'ovo', ['alho', 'cebola']], ['couve', 'cheiro', 'arrozp'],
  [[2, 'xícaras de', 0, 'escorrido, sem caldo'], [1, 'xícara de', 1], [200, 'g de', 2, 'em pedaços'], [3, '', 3], [3, 'dentes de', 'alho']],
  [['Frite {2} até dourar bem.', 8], ['Refogue alho e cebola.', 2], 'Faça os ovos mexidos no canto da panela.', ['Junte o feijão escorrido e a couve, se tiver.', 3], ['Ponha a farinha aos poucos, sem deixar secar.', 2]], '');
r('parmegiana', 'Berinjela à parmegiana de frigideira', 35, 2, ['berinjela', ['molho', 'tomate'], 'queijo'], ['ovo', 'trigo', 'parmesao', 'presunto', 'alho'],
  [[1, '', 0, 'em rodelas grossas'], [1, 'sachê de', 1], [150, 'g de', 2, 'fatiado']],
  [['Salgue as rodelas e deixe soltar água. Depois seque.', 10], ['Doure dos dois lados com pouco óleo.', 8], e => e[1] === 'tomate' ? ['Cozinhe {1} picado com alho e um pouco de água até virar molho.', 9] : ['Aqueça {1} com alho em outra panela.', 5], ['Monte em camadas na frigideira: berinjela, molho e queijo. Tampe até derreter.', 6]], '');
r('pizzaabobrinha', 'Pizza de abobrinha', 20, 2, ['abobrinha', 'queijo', ['molho', 'tomate']], ['presunto', 'azeitona', 'cebola', 'atum', 'linguica'],
  [[1, '', 0, 'em rodelas de 1 cm'], [150, 'g de', 1], [0.5, 'xícara de', 2]],
  [['Doure as rodelas de um lado, com sal.', 4], e => e[2] === 'tomate' ? 'Vire e ponha uma rodela de tomate e queijo em cada uma.' : 'Vire e ponha um pouco de molho e queijo em cada uma.', ['Tampe em fogo baixo até derreter.', 4]], '');
r('pizzapao', 'Pizza de pão', 12, 2, [['pao', 'paoforma'], 'queijo', ['molho', 'tomate']], ['presunto', 'azeitona', 'milho', 'cebola', 'atum', 'salsicha', 'linguica'],
  [[2, '', 0], [150, 'g de', 1], [0.5, 'xícara de', 2]],
  [e => e[0] === 'pao' ? 'Abra o pão ao meio e toste de leve.' : 'Toste o pão de leve.', e => e[2] === 'tomate' ? 'Cubra com rodelas finas de tomate, queijo e o que mais tiver.' : 'Passe {2}, cubra com queijo e com o que tiver.', ['Leve à airfryer, forno ou frigideira tampada até borbulhar.', 6], 'Orégano por cima e pronto.'], 'Tostar antes evita pão mole.');
r('torta', 'Torta de liquidificador', 55, 6, ['ovo', 'leite', 'trigo', ['frango', 'atum', 'sardinha', 'presunto', 'queijo', 'salsicha', 'moida']], ['milho', 'ervilha', 'tomate', 'cebola', 'azeitona', 'cheiro'],
  [[3, '', 0], [2, 'xícaras de', 1], [2, 'xícaras de', 2], [2, 'xícaras de', 3, 'cozido e desfiado'], [0.75, 'xícara de', 'oleo'], [1, 'colher (sopa) de', 'fermento']],
  ['Ligue o forno em 200 graus e unte uma forma.', 'Bata ovos, leite, óleo e sal. Junte a farinha e bata até ficar liso. Misture o fermento no final.', 'Metade da massa na forma, {3} e os complementos por cima, depois o resto da massa.', ['Asse até dourar e o palito sair limpo.', 40]], 'O recheio tem que estar pronto e sem caldo.');
r('batatarustica', 'Batata rústica com queijo', 40, 2, ['batata', ['queijo', 'requeijao', 'parmesao']], ['bacon', 'alho', 'cheiro', 'linguica'],
  [[4, '', 0, 'em gomos, com casca'], [100, 'g de', 1]],
  [['Cozinhe os gomos em água com sal só até começar a amaciar.', 8], 'Escorra, seque e misture com óleo, sal e alho.', ['Airfryer a 200 graus ou forno bem quente, virando na metade.', 25], ['Cubra com {1}, ponha bacon se tiver e volte até derreter.', 3]], 'A pré-cozida é o segredo da casca crocante.');
r('pure', 'Purê com linguiça acebolada', 35, 3, [['batata', 'mandioca', 'batatadoce', 'abobora'], ['linguica', 'salsicha'], 'cebola', ['leite', 'manteiga', 'creme', 'requeijao']], ['cheiro', 'alho'],
  [[700, 'g de', 0], [300, 'g de', 1], [2, '', 2, 'em rodelas'], [0.5, 'xícara de', 3]],
  [['Cozinhe {0} em água com sal até desmanchar.', 18], ['Em paralelo, cozinhe {1} na frigideira com um pouco de água, tampada.', 8], ['Destampe, deixe secar e doure. Junte a cebola.', 7], 'Amasse {0} com {3} até virar um purê liso e prove o sal.'], '');
r('ovosmolho', 'Ovos no molho de tomate', 20, 2, ['ovo', ['molho', 'tomate'], ['alho', 'cebola']], ['pimentao', 'queijo', 'pao', 'linguica', 'cheiro'],
  [[4, '', 0], [1, 'sachê de', 1], [2, 'dentes de', 'alho'], [1, '', 'cebola', 'picada']],
  [['Refogue cebola, alho e pimentão, se tiver.', 5], ['Junte {1} e deixe encorpar.', 7], 'Abra buracos no molho e quebre um ovo em cada.', ['Tampe em fogo baixo. Clara firme, gema mole.', 5]], 'Uma panela só. Coma com pão, direto dela.');
r('lamen', 'Lámen turbinado', 10, 1, ['lamen', 'ovo', ['cenoura', 'repolho', 'milho', 'couve', 'espinafre', 'brocolis', 'cogumelo']], ['shoyu', 'frango', 'carne', 'bacon', 'alho', 'cheiro'],
  [[1, 'pacote de', 0], [1, '', 1], [1, 'xícara de', 2, 'em tiras finas']],
  [['Cozinhe o ovo em água fervendo e passe na água fria.', 7], ['Refogue {2} com alho em outra panela.', 2], ['Junte água e o macarrão. Use só metade do tempero.', 3], 'Sirva com o ovo cortado ao meio e um fio de shoyu.'], 'Metade do sachê já salga bem.');
r('tortilha', 'Tortilha de batata', 30, 3, ['ovo', 'batata', 'cebola'], ['linguica', 'queijo', 'alho', 'pimentao'],
  [[5, '', 0], [3, '', 1, 'em fatias finas'], [1, '', 2, 'fatiada']],
  [['Cozinhe batata e cebola em bastante óleo, fogo baixo, até amaciar.', 14], 'Escorra o óleo e misture com os ovos batidos e sal.', ['Volte à frigideira em fogo baixo até firmar embaixo.', 5], ['Vire com a ajuda de um prato e termine.', 4]], 'Deixe a mistura descansar 5 minutos antes de fritar.');
r('lentilha', 'Lentilha com linguiça', 40, 4, ['lentilha', ['linguica', 'bacon'], ['cebola', 'alho']], ['cenoura', 'batata', 'tomate', 'arrozp', 'arroz', 'cheiro'],
  [[1, 'xícara de', 0], [250, 'g de', 1, 'em rodelas'], [1, '', 'cebola', 'picada'], [2, 'dentes de', 'alho'], [4, 'xícaras de', 'agua']],
  [['Doure {1}.', 6], ['Refogue cebola e alho na gordura.', 3], ['Junte a lentilha lavada, a água e os legumes. Fogo baixo, meio tampado.', 28], 'Acerte o sal só no final.'], 'Lentilha não precisa ficar de molho.');
r('repolho', 'Repolho refogado com carne', 25, 3, ['repolho', ['moida', 'linguica', 'bacon', 'carne'], ['alho', 'cebola']], ['cenoura', 'tomate', 'molho', 'shoyu', 'ovo'],
  [[0.5, '', 0, 'em tiras finas'], [300, 'g de', 1], [2, 'dentes de', 'alho'], [1, '', 'cebola', 'picada']],
  [e => [e[1] === 'carne' ? 'Corte {1} em tirinhas e doure até cozinhar por completo.' : 'Doure {1} até cozinhar por completo.', 9], ['Junte cebola e alho.', 2], ['Entre com o repolho e sal. Ele murcha rápido.', 8]], 'Parece muito repolho na panela. Em 5 minutos vira um terço.');
r('graoespinafre', 'Grão-de-bico com verdura', 20, 2, ['grao', ['espinafre', 'couve'], 'alho'], ['tomate', 'molho', 'linguica', 'ovo', 'cebola', 'limao'],
  [[1, 'lata de', 0, 'escorrida'], [1, 'maço de', 1], [4, 'dentes de', 2, 'fatiados']],
  [['Doure o alho no azeite.', 2], ['Junte o grão-de-bico e deixe tostar um pouco. Amasse alguns.', 5], ['Entre com tomate ou meia xícara de água.', 5], ['Ponha {1} e mexa até murchar.', 2]], '');
r('misto', 'Misto-quente de frigideira', 8, 1, [['paoforma', 'pao'], 'queijo', ['presunto', 'tomate', 'ovo']], ['manteiga', 'requeijao'],
  [[2, 'fatias de', 0], [2, 'fatias de', 1], [2, 'fatias de', 2], [1, 'colher (chá) de', 'manteiga']],
  [e => e[2] === 'ovo' && ['Frite {2} e reserve.', 2], 'Passe manteiga do lado de fora do pão, não de dentro.', ['Monte e leve à frigideira em fogo baixo, com um peso em cima.', 3], ['Vire e doure do outro lado.', 3]], 'Fogo baixo derrete o queijo antes de queimar o pão.');
r('fricasse', 'Fricassê de frango', 40, 4, ['frango', ['creme', 'requeijao'], 'milho', 'queijo'], ['batatapalha', 'azeitona', 'cebola', 'alho'],
  [[500, 'g de', 0, 'cozido e desfiado'], [1, 'caixinha de', 1], [1, 'lata de', 2], [150, 'g de', 3]],
  [['Cozinhe o frango em água com sal e desfie.', 18], 'Bata {1} com metade do milho.', ['Misture com o frango e o resto do milho e aqueça.', 4], ['Num refratário, cubra com queijo e leve ao forno até dourar.', 12], 'Batata palha por cima na hora de servir.'], 'Sobrou frango assado? Já pula o primeiro passo.');
r('panquecabanana', 'Panqueca de banana e aveia', 12, 1, ['banana', 'ovo', 'aveia'], ['leite', 'manteiga'],
  [[1, '', 0, 'madura'], [2, '', 1], [4, 'colheres (sopa) de', 2]],
  ['Amasse a banana e misture com os ovos e a aveia.', ['Faça discos pequenos em frigideira untada, fogo baixo.', 3], ['Vire quando aparecerem bolhas.', 2]], 'Boa para quando ninguém quer janta de verdade.');
r('arrozsardinha', 'Arroz de sardinha', 15, 2, ['arrozp', ['sardinha', 'atum'], ['tomate', 'molho'], ['cebola', 'alho']], ['cheiro', 'limao', 'azeitona', 'ovo', 'pimentao'],
  [[2, 'xícaras de', 0], [1, 'lata de', 1], [1, '', 2, 'picado'], [1, '', 'cebola', 'picada']],
  [['Refogue {3} e {2}.', 5], ['Junte {1} em pedaços grandes.', 2], ['Misture o arroz e aqueça.', 4], 'Finalize com limão e cheiro-verde.'], '');
r('legumes', 'Legumes assados com queijo', 45, 3, [['batata', 'batatadoce', 'abobora', 'mandioca'], ['cenoura', 'abobrinha', 'berinjela', 'pimentao', 'brocolis'], 'cebola', ['queijo', 'parmesao']], ['linguica', 'tomate', 'cheiro', 'alho'],
  [[3, 'xícaras de', 0, 'em cubos'], [3, 'xícaras de', 1, 'em pedaços'], [1, '', 2, 'em gomos'], [100, 'g de', 3]],
  ['Forno em 220 graus. Misture tudo com óleo e sal numa assadeira, sem amontoar.', ['Asse até dourar as pontas, mexendo na metade.', 32], ['Cubra com {3} e volte ao forno.', 5]], 'Legume amontoado cozinha no vapor. Use duas formas se precisar.');
r('cogumelo', 'Macarrão com cogumelo na manteiga', 18, 2, ['cogumelo', 'macarrao', 'alho', ['manteiga', 'creme']], ['parmesao', 'cheiro', 'espinafre', 'cebola'],
  [[200, 'g de', 0, 'fatiado'], [200, 'g de', 1], [3, 'dentes de', 2], [2, 'colheres (sopa) de', 3]],
  [['Cozinhe o macarrão em água com sal e guarde meia xícara da água.', 9], ['Doure o cogumelo em fogo alto, sem sal, até secar.', 6], ['Junte {2}, {3} e sal.', 1], 'Misture a massa com a água guardada até envolver.'], 'Sal no começo faz o cogumelo soltar água.');
r('saladona', 'Salada que vira janta', 15, 2, [['alface', 'repolho', 'couve', 'espinafre'], ['frango', 'atum', 'ovo', 'grao', 'queijo', 'sardinha'], ['tomate', 'cenoura', 'pepino', 'milho']], ['limao', 'azeitona', 'parmesao', 'pao', 'cebola'],
  [[4, 'xícaras de', 0, 'rasgadas'], [200, 'g de', 1, 'em tiras'], [1, 'xícara de', 2, 'em cubinhos']],
  ['Lave bem as folhas e seque. Folha molhada não segura tempero.', e => ({ frango: ['Grelhe {1} com sal até não ter parte rosada.', 8], ovo: ['Cozinhe os ovos em água fervendo e corte ao meio.', 10], grao: 'Lave {1} em água corrente e escorra.', queijo: 'Corte {1} em cubos.' })[e[1]] || 'Escorra bem {1}.', 'Misture limão, azeite e sal num pote e chacoalhe.', 'Monte com {2} e tempere só na hora de comer.'], 'Pão velho em cubos, tostado na frigideira, dá a crocância.');
export const RECEITAS = R;
export const BASICO = { agua: 'água', oleo: 'óleo', sal: 'sal', fermento: 'fermento em pó' };
