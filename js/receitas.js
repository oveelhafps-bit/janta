// Ingredientes e receitas do Janta.
// ING: n nome, a artigo, p plural, g grupo, c é carne/peixe
const i = (n, a, g, p, c, u) => ({ n, a, g, p: p || n, c: !!c, u }); // u: nome quando se conta um só
export const ING = {
  ovo: i('ovo', 'o', 'carne', 'ovos'), frango: i('frango', 'o', 'carne', '', 1), carne: i('carne', 'a', 'carne', 'bifes', 1, 'bife'), porco: i('bisteca de porco', 'a', 'carne', 'bistecas de porco', 1), moida: i('carne moída', 'a', 'carne', '', 1), linguica: i('linguiça', 'a', 'carne', 'linguiças', 1), salsicha: i('salsicha', 'a', 'carne', 'salsichas', 1),
  bacon: i('bacon', 'o', 'carne', '', 1), presunto: i('presunto', 'o', 'carne', '', 1), atum: i('atum', 'o', 'carne', '', 1), sardinha: i('sardinha', 'a', 'carne', '', 1), peixe: i('peixe', 'o', 'carne', '', 1), camarao: i('camarão', 'o', 'carne', '', 1), peru: i('peito de peru', 'o', 'carne', '', 1),
  queijo: i('queijo', 'o', 'frio'), parmesao: i('queijo ralado', 'o', 'frio'), leite: i('leite', 'o', 'frio'), creme: i('creme de leite', 'o', 'frio'), requeijao: i('requeijão', 'o', 'frio'), manteiga: i('manteiga', 'a', 'frio'), iogurte: i('iogurte natural', 'o', 'frio'), ricota: i('ricota', 'a', 'frio'),
  tomate: i('tomate', 'o', 'horta', 'tomates'), cebola: i('cebola', 'a', 'horta', 'cebolas'), alho: i('alho', 'o', 'horta'), batata: i('batata', 'a', 'horta', 'batatas'), cenoura: i('cenoura', 'a', 'horta', 'cenouras'), pimentao: i('pimentão', 'o', 'horta', 'pimentões'), abobrinha: i('abobrinha', 'a', 'horta', 'abobrinhas'), berinjela: i('berinjela', 'a', 'horta', 'berinjelas'), brocolis: i('brócolis', 'o', 'horta'), couve: i('couve', 'a', 'horta'), repolho: i('repolho', 'o', 'horta'), alface: i('alface', 'a', 'horta'), pepino: i('pepino', 'o', 'horta', 'pepinos'), milho: i('milho', 'o', 'horta'), ervilha: i('ervilha', 'a', 'horta'), cogumelo: i('cogumelo', 'o', 'horta', 'cogumelos'), abobora: i('abóbora', 'a', 'horta'), mandioca: i('mandioca', 'a', 'horta'), batatadoce: i('batata-doce', 'a', 'horta', 'batatas-doces'), espinafre: i('espinafre', 'o', 'horta'), couveflor: i('couve-flor', 'a', 'horta'), quiabo: i('quiabo', 'o', 'horta', 'quiabos'), chuchu: i('chuchu', 'o', 'horta', 'chuchus'), cheiro: i('cheiro-verde', 'o', 'horta'), limao: i('limão', 'o', 'horta', 'limões'), banana: i('banana', 'a', 'horta', 'bananas'), abacate: i('abacate', 'o', 'horta', 'abacates'), maca: i('maçã', 'a', 'horta', 'maçãs'), morango: i('morango', 'o', 'horta', 'morangos'), mamao: i('mamão', 'o', 'horta', 'mamões'), manga: i('manga', 'a', 'horta', 'mangas'), beterraba: i('beterraba', 'a', 'horta', 'beterrabas'), vagem: i('vagem', 'a', 'horta'),
  arrozp: i('arroz pronto', 'o', 'armario'), feijao: i('feijão pronto', 'o', 'armario'), arroz: i('arroz cru', 'o', 'armario'), macarrao: i('macarrão', 'o', 'armario'), lamen: i('macarrão instantâneo', 'o', 'armario'), pao: i('pão francês', 'o', 'armario', 'pães franceses'), paoforma: i('pão de forma', 'o', 'armario'), molho: i('molho de tomate', 'o', 'armario'), tapioca: i('goma de tapioca', 'a', 'armario'), flocao: i('flocão de milho', 'o', 'armario'), farofa: i('farinha de mandioca', 'a', 'armario'), trigo: i('farinha de trigo', 'a', 'armario'), maionese: i('maionese', 'a', 'armario'), ketchup: i('ketchup', 'o', 'armario'), shoyu: i('shoyu', 'o', 'armario'), grao: i('grão-de-bico', 'o', 'armario'), lentilha: i('lentilha', 'a', 'armario'), azeitona: i('azeitona', 'a', 'armario', 'azeitonas'), aveia: i('aveia', 'a', 'armario'), integral: i('arroz integral pronto', 'o', 'armario'), amendoim: i('pasta de amendoim', 'a', 'armario'), cacau: i('cacau em pó', 'o', 'armario'), chia: i('chia', 'a', 'armario'), whey: i('whey', 'o', 'armario'), batatapalha: i('batata palha', 'a', 'armario'), mostarda: i('mostarda', 'a', 'armario'), lcoco: i('leite de coco', 'o', 'armario'), fuba: i('fubá', 'o', 'armario'), palmito: i('palmito', 'o', 'armario'), wrap: i('pão folha', 'o', 'armario', 'pães folha'), pastel: i('massa de pastel', 'a', 'armario'),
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
/* ---------- massas ---------- */
r('macbrocolis', 'Macarrão com brócolis e alho', 18, 2, ['macarrao', 'brocolis', 'alho'], ['parmesao', 'bacon', 'linguica', 'limao', 'queijo'],
  [[200, 'g de', 0], [2, 'xícaras de', 1, 'em buquês pequenos'], [5, 'dentes de', 2, 'fatiados'], [4, 'colheres (sopa) de', 'oleo', 'ou azeite']],
  [['Cozinhe o macarrão em água com sal. Nos 3 minutos finais, jogue o brócolis junto.', 9], ['Doure o alho no óleo em fogo baixo, sem queimar.', 4], 'Guarde meia xícara da água e escorra o macarrão com o brócolis.', ['Misture tudo na frigideira, pingando a água até virar um molho.', 2]], 'Brócolis cozido junto da massa economiza uma panela.');
r('maclinguica', 'Macarrão com linguiça e tomate', 28, 3, ['macarrao', 'linguica', ['tomate', 'molho'], ['cebola', 'alho']], ['parmesao', 'pimentao', 'cheiro', 'azeitona'],
  [[250, 'g de', 0], [250, 'g de', 1, 'sem a pele, em pedaços'], [3, '', 2, 'picados'], [1, '', 'cebola', 'picada']],
  [['Doure a linguiça em fogo alto até ficar bem corada.', 8], ['Refogue a cebola ou o alho na mesma panela.', 3], ['Junte {2} e meia xícara de água e deixe apurar.', 8], ['Cozinhe o macarrão em água com sal e misture no molho.', 9]], 'Tire a pele da linguiça: ela se desfaz e vira molho.');
r('macqueijo', 'Macarrão com queijo de panela', 16, 2, ['macarrao', ['queijo', 'parmesao'], ['leite', 'creme', 'requeijao']], ['manteiga', 'bacon', 'presunto', 'cheiro'],
  [[200, 'g de', 0], [150, 'g de', 1, 'ralado'], [0.5, 'xícara de', 2]],
  [['Cozinhe o macarrão em água com sal e guarde meia xícara da água.', 9], ['Volte a massa pra panela com {2}, em fogo baixo, e mexa.', 2], ['Junte {1} aos poucos, mexendo, até virar um creme.', 3], 'Ficou grosso? Pingue a água guardada.'], 'Fogo baixo: quente demais, o queijo empelota.');
r('macforno', 'Macarrão de forno', 45, 4, ['macarrao', ['molho', 'tomate'], 'queijo', ['presunto', 'moida', 'frango', 'linguica', 'atum']], ['requeijao', 'creme', 'milho', 'ervilha', 'azeitona', 'parmesao'],
  [[400, 'g de', 0], [1, 'sachê de', 1], [200, 'g de', 2, 'em fatias ou ralado'], [200, 'g de', 3, 'picado']],
  [['Cozinhe o macarrão em água com sal, 2 minutos a menos que o pacote manda.', 8], e => /presunto|atum/.test(e[3]) ? 'Misture {3} no molho.' : ['Refogue {3} até cozinhar por completo.', 10], 'Numa travessa, misture a massa com {1} e metade do queijo.', ['Cubra com o resto do queijo e leve ao forno a 200 graus até dourar.', 20]], 'Massa bem molhada antes do forno não resseca.');
r('macabobrinha', 'Macarrão com abobrinha e limão', 18, 2, ['macarrao', 'abobrinha', ['alho', 'cebola']], ['limao', 'parmesao', 'queijo', 'cheiro', 'camarao'],
  [[200, 'g de', 0], [1, '', 1, 'em tirinhas'], [3, 'dentes de', 'alho']],
  [['Cozinhe o macarrão em água com sal e guarde meia xícara da água.', 9], ['Doure o alho ou a cebola em azeite.', 2], ['Junte a abobrinha em fogo alto, com sal, só até murchar.', 4], 'Misture a massa com a água guardada e finalize com limão, se tiver.'], 'Abobrinha solta água se ficar muito tempo no fogo. Quatro minutos bastam.');
r('macsugo', 'Espaguete ao sugo de tomate fresco', 25, 2, ['macarrao', 'tomate', ['alho', 'cebola']], ['parmesao', 'cheiro', 'azeitona', 'queijo'],
  [[200, 'g de', 0], [5, '', 1, 'bem maduros, picados'], [3, 'dentes de', 'alho']],
  [['Doure o alho ou a cebola em 3 colheres de óleo ou azeite.', 2], ['Junte o tomate, sal e uma pitada de açúcar. Fogo médio, amassando.', 12], ['Cozinhe o macarrão em água com sal e guarde meia xícara da água.', 9], ['Jogue a massa no molho e mexa com um pouco da água guardada.', 2]], 'Tomate pálido? Uma colher de molho pronto dá cor.');
r('macbranco', 'Macarrão ao molho branco', 25, 3, ['macarrao', 'leite', 'trigo', 'manteiga'], ['queijo', 'parmesao', 'presunto', 'brocolis', 'frango', 'ervilha', 'cebola'],
  [[250, 'g de', 0], [2, 'xícaras de', 1], [2, 'colheres (sopa) de', 2], [2, 'colheres (sopa) de', 3]],
  [['Cozinhe o macarrão em água com sal.', 9], ['Derreta a manteiga, junte a farinha e mexa por 1 minuto.', 1], ['Ponha o leite aos poucos, sem parar de mexer, até engrossar.', 6], 'Acerte o sal, junte o queijo ou o presunto, se tiver, e misture a massa.'], 'Empelotou? Tire do fogo e bata com um garfo.');
r('nhoque', 'Nhoque de batata', 50, 3, ['batata', 'trigo', 'ovo', ['molho', 'tomate']], ['parmesao', 'queijo', 'moida', 'linguica'],
  [[600, 'g de', 0], [1, 'xícara de', 1, 'e mais um pouco pra polvilhar'], [1, '', 2], [1, 'sachê de', 3]],
  [['Cozinhe a batata com casca em água com sal até ficar macia.', 20], 'Descasque, esprema e espere amornar.', 'Misture o ovo, sal e a farinha aos poucos, só até desgrudar das mãos.', 'Faça rolinhos, corte em pedaços e polvilhe farinha.', ['Cozinhe os pedaços em água fervendo. Subiu, espere 1 minuto e tire.', 4], ['Sirva com {3} bem quente.', 5]], 'Farinha demais deixa o nhoque duro. Pare assim que a massa não grudar.');
r('lasanhapao', 'Lasanha de pão de forma', 35, 4, ['paoforma', ['molho', 'tomate'], 'queijo', ['presunto', 'moida', 'frango']], ['requeijao', 'creme', 'parmesao', 'milho'],
  [[12, 'fatias de', 0], [1, 'sachê de', 1], [250, 'g de', 2, 'em fatias'], [200, 'g de', 3]],
  [e => /moida|frango/.test(e[3]) && ['Refogue {3} com sal até cozinhar por completo.', 10], 'Espalhe um pouco do molho no fundo da travessa.', 'Monte camadas de pão, molho, {3n} e queijo. Termine com queijo.', ['Cubra com papel-alumínio e leve ao forno a 200 graus.', 15], ['Tire o papel e deixe dourar.', 8]], 'Pão bem molhado fica com textura de massa.');
r('lasanhaabobrinha', 'Lasanha de abobrinha', 45, 4, ['abobrinha', 'moida', ['molho', 'tomate'], 'queijo'], ['cebola', 'alho', 'parmesao', 'presunto', 'requeijao'],
  [[3, '', 0, 'em fatias finas, no comprido'], [400, 'g de', 1], [1, 'sachê de', 2], [250, 'g de', 3, 'em fatias']],
  [['Salgue a abobrinha, espere soltar água e seque bem.', 10], ['Doure a carne moída até secar a água. Junte cebola e alho, se tiver.', 9], ['Entre com {2} e deixe apurar.', 6], 'Numa travessa, alterne abobrinha, carne e queijo.', ['Leve ao forno a 200 graus até borbulhar.', 20]], 'Secar a abobrinha é o que impede a lasanha de virar sopa.');
r('yakisoba', 'Yakisoba de casa', 30, 3, [['lamen', 'macarrao'], ['frango', 'carne'], ['cenoura', 'repolho', 'brocolis', 'pimentao'], 'shoyu'], ['cebola', 'alho', 'cogumelo', 'couveflor'],
  [[2, 'pacotes de', 0, 'sem o tempero'], [300, 'g de', 1, 'em tiras'], [3, 'xícaras de', 2, 'em tiras'], [0.25, 'xícara de', 3]],
  [['Cozinhe {0} em água, escorra e solte com um fio de óleo.', 4], ['Doure {1} em fogo alto até cozinhar por completo. Reserve.', 7], ['Na mesma panela, salteie {2} com cebola e alho, se tiver. Tem que ficar firme.', 5], 'Misture num pote o shoyu, meia xícara de água e 1 colher (chá) de amido ou farinha.', ['Volte {1} e o macarrão, regue com o molho e mexa até engrossar.', 2]], 'Fogo alto e panela larga. Amontoado, o legume cozinha no vapor e murcha.');
r('sopafeijao', 'Sopa de feijão com macarrão', 25, 4, ['feijao', 'macarrao', ['bacon', 'linguica'], ['alho', 'cebola']], ['couve', 'cenoura', 'batata', 'cheiro', 'tomate'],
  [[3, 'xícaras de', 0, 'com o caldo'], [1, 'xícara de', 1, 'miúdo ou quebrado'], [100, 'g de', 2, 'picado'], [2, 'dentes de', 'alho'], [2, 'xícaras de', 'agua']],
  [['Frite {2} até dourar.', 5], ['Refogue o alho ou a cebola na gordura.', 2], ['Bata metade do feijão com a água e junte tudo na panela.', 5], ['Quando ferver, ponha o macarrão e cozinhe, mexendo de vez em quando.', 10]], 'Engrossa ao esfriar. Guarde um pouco de água quente pra soltar.');

/* ---------- arroz ---------- */
r('galinhada', 'Galinhada', 45, 4, ['arroz', 'frango', ['cebola', 'alho'], ['tomate', 'pimentao', 'cenoura']], ['milho', 'ervilha', 'cheiro', 'azeitona', 'linguica'],
  [[2, 'xícaras de', 0], [600, 'g de', 1, 'em pedaços'], [1, '', 'cebola', 'picada'], [2, '', 3, 'picados'], [4, 'xícaras de', 'agua', 'quente']],
  [['Tempere o frango com sal e doure bem de todos os lados.', 12], ['Junte cebola, alho e {3} e refogue.', 4], ['Ponha o arroz e mexa bem.', 1], ['Cubra com a água quente, tampe e cozinhe em fogo baixo até secar.', 18], ['Desligue e deixe tampado.', 5]], 'Colorau ou açafrão-da-terra dão a cor amarela de festa.');
r('risoto', 'Risoto de panela comum', 35, 3, ['arroz', ['parmesao', 'queijo'], ['manteiga', 'creme', 'requeijao'], ['cebola', 'alho']], ['cogumelo', 'abobora', 'linguica', 'camarao', 'limao', 'ervilha', 'espinafre', 'frango'],
  [[1, 'xícara de', 0], [0.5, 'xícara de', 1], [2, 'colheres (sopa) de', 2], [1, '', 'cebola', 'picada'], [4, 'xícaras de', 'agua', 'quente, com sal']],
  [['Refogue a cebola ou o alho em um fio de óleo.', 3], ['Junte o arroz sem lavar e mexa até ficar transparente nas pontas.', 2], ['Ponha uma concha de água quente, mexa e espere secar. Repita até o arroz ficar macio.', 20], ['Desligue e misture {2} e {1} com força, até ficar cremoso.', 1]], 'Com arroz arbóreo fica clássico. Com o comum, mexa mais no final.');
r('arrozforno', 'Arroz de forno', 35, 4, ['arrozp', 'queijo', ['presunto', 'frango', 'linguica', 'atum'], ['creme', 'requeijao', 'ovo']], ['milho', 'ervilha', 'cenoura', 'azeitona', 'molho', 'batatapalha', 'tomate'],
  [[4, 'xícaras de', 0], [200, 'g de', 1, 'ralado'], [150, 'g de', 2, 'picado'], [1, 'caixinha de', 3]],
  [e => /frango|linguica/.test(e[2]) && ['Refogue {2} até cozinhar por completo.', 8], 'Misture o arroz com {2}, {3} e o que tiver de milho, ervilha ou cenoura.', 'Prove o sal e ponha numa travessa.', ['Cubra com o queijo e leve ao forno a 200 graus até dourar.', 20]], 'Arroz de ontem fica melhor que o feito na hora.');
r('baiao', 'Baião de dois', 25, 4, ['arrozp', 'feijao', ['queijo', 'requeijao'], ['bacon', 'linguica']], ['cebola', 'alho', 'cheiro', 'manteiga', 'tomate', 'pimentao'],
  [[3, 'xícaras de', 0], [2, 'xícaras de', 1, 'escorrido'], [150, 'g de', 2, 'em cubos'], [150, 'g de', 3, 'em cubos'], [1, '', 'cebola', 'picada']],
  [['Frite {3} até dourar.', 6], ['Refogue cebola e alho na gordura.', 3], ['Junte o feijão e depois o arroz, mexendo com cuidado.', 4], ['Misture {2} e cheiro-verde, se tiver. Tampe só até derreter.', 2]], 'Queijo coalho dourado à parte deixa com cara de restaurante.');
r('bolinhoarroz', 'Bolinho de arroz', 25, 3, ['arrozp', 'ovo', 'trigo'], ['queijo', 'parmesao', 'cheiro', 'cebola', 'cenoura', 'presunto', 'atum'],
  [[2, 'xícaras de', 0, 'bem cozido'], [2, '', 1], [4, 'colheres (sopa) de', 2]],
  ['Amasse o arroz com um garfo. Misture os ovos, sal e o que tiver de queijo, cheiro-verde ou cebola.', 'Junte a farinha até dar liga.', ['Frite colheradas em óleo quente, virando, até dourar.', 10], 'Escorra em papel e sirva quente.'], 'Na airfryer: pincele óleo e deixe 15 minutos a 200 graus.');
r('mjadra', 'Arroz com lentilha e cebola dourada', 40, 3, ['arroz', 'lentilha', 'cebola'], ['alho', 'cheiro', 'limao', 'frango', 'linguica'],
  [[1, 'xícara de', 0], [0.5, 'xícara de', 1], [3, '', 2, 'em rodelas finas'], [3.5, 'xícaras de', 'agua']],
  [['Cozinhe a lentilha na água com sal.', 10], ['Enquanto isso, frite a cebola em bastante óleo, em fogo médio, até ficar bem marrom.', 15], ['Junte o arroz à lentilha, tampe e cozinhe em fogo baixo até secar.', 15], 'Cubra com a cebola dourada.'], 'A cebola bem escura, sem queimar, é o tempero do prato.');
r('arrozcamarao', 'Arroz com camarão', 35, 3, ['arroz', 'camarao', ['tomate', 'molho'], ['cebola', 'alho']], ['pimentao', 'lcoco', 'cheiro', 'limao', 'ervilha'],
  [[1, 'xícara de', 0], [400, 'g de', 1, 'limpo'], [2, '', 2, 'picados'], [1, '', 'cebola', 'picada'], [2, 'xícaras de', 'agua', 'quente']],
  [['Salteie o camarão em fogo alto e reserve.', 2], ['Refogue cebola, alho e {2} na mesma panela.', 5], ['Junte o arroz, a água quente e sal. Tampe em fogo baixo.', 16], ['Volte o camarão, misture e deixe tampado com o fogo desligado.', 5]], 'Camarão entra no fim. Passou do ponto, vira borracha.');
r('arrozgrega', 'Arroz à grega de sobra', 12, 3, ['arrozp', ['cenoura', 'pimentao'], ['ervilha', 'milho'], ['presunto', 'bacon']], ['cebola', 'alho', 'manteiga', 'ovo', 'cheiro'],
  [[3, 'xícaras de', 0], [1, '', 1, 'em cubinhos'], [0.5, 'xícara de', 2], [100, 'g de', 3, 'picado']],
  [['Doure {3} em um fio de óleo ou manteiga.', 3], ['Junte {1} em cubinhos bem pequenos e refogue.', 4], ['Ponha {2} e o arroz e mexa até aquecer.', 4]], 'Cubinhos pequenos cozinham rápido e ficam firmes.');

/* ---------- frango e carne ---------- */
r('fileparm', 'Filé à parmegiana', 35, 2, [['frango', 'carne'], 'ovo', ['trigo', 'farofa', 'aveia'], ['molho', 'tomate'], 'queijo'], ['presunto', 'parmesao', 'arrozp', 'batata'],
  [[2, 'filés de', 0, 'finos'], [1, '', 1, 'batido'], [1, 'xícara de', 2, 'ou de rosca'], [1, 'sachê de', 3], [150, 'g de', 4, 'em fatias']],
  ['Tempere {0} com sal. Passe no ovo batido e depois na farinha.', ['Doure em óleo quente, virando na metade, até cozinhar por completo.', 8], 'Arrume numa travessa, cubra com {3} e o queijo.', ['Leve ao forno a 200 graus até derreter e borbulhar.', 12]], 'Farinha de rosca ou pão velho ralado deixa mais crocante.');
r('frangomostarda', 'Frango ao molho de mostarda', 25, 3, ['frango', 'mostarda', ['creme', 'requeijao', 'leite']], ['cebola', 'alho', 'cogumelo', 'brocolis', 'batata'],
  [[500, 'g de', 0, 'em cubos'], [2, 'colheres (sopa) de', 1], [1, 'caixinha de', 2]],
  [['Tempere o frango com sal e doure até não ter parte rosada.', 10], ['Refogue cebola e alho, se tiver, na mesma panela.', 3], ['Baixe o fogo e junte a mostarda e {2}.', 3], ['Deixe engrossar sem ferver.', 3]], 'Uma colherinha de mel equilibra a mostarda forte.');
r('frangobatata', 'Frango assado com batata', 60, 4, ['frango', 'batata', ['alho', 'cebola']], ['limao', 'cenoura', 'cheiro', 'linguica', 'batatadoce'],
  [[1, 'kg de', 0, 'coxa e sobrecoxa'], [4, '', 1, 'em gomos'], [4, 'dentes de', 'alho']],
  ['Tempere o frango com sal, alho amassado e limão, se tiver.', 'Espalhe as batatas na assadeira com óleo e sal. Frango por cima, pele pra cima.', ['Cubra com papel-alumínio e leve ao forno a 200 graus.', 30], ['Tire o papel e deixe dourar até o suco sair transparente.', 20]], 'Regue as batatas com o caldo da assadeira antes de servir.');
r('frangoquiabo', 'Frango com quiabo', 42, 4, ['frango', 'quiabo', ['cebola', 'alho'], ['tomate', 'molho']], ['pimentao', 'cheiro', 'limao', 'fuba', 'arrozp'],
  [[600, 'g de', 0, 'em pedaços'], [300, 'g de', 1, 'em rodelas'], [1, '', 'cebola', 'picada'], [2, '', 3, 'picados']],
  [['Frite o quiabo em fogo alto, sem tampa, até perder a baba. Reserve.', 7], ['Tempere o frango com sal e doure bem.', 10], ['Junte cebola, alho e {3}.', 4], ['Ponha uma xícara de água, tampe e cozinhe até o frango ficar macio.', 15], ['Volte o quiabo só pra aquecer.', 2]], 'Quiabo seco e panela quente: é assim que a baba vai embora.');
r('frangoempanado', 'Frango empanado crocante', 25, 3, ['frango', 'ovo', ['trigo', 'farofa', 'aveia']], ['limao', 'parmesao', 'alho', 'maionese', 'batata'],
  [[500, 'g de', 0, 'em tiras'], [2, '', 1, 'batidos'], [1.5, 'xícaras de', 2]],
  ['Tempere o frango com sal e alho, se tiver.', 'Passe as tiras no ovo e depois na farinha, apertando bem.', ['Frite em óleo quente, poucas por vez, até dourar e cozinhar por dentro.', 12], 'Escorra em papel e esprema limão na hora.'], 'Na airfryer: 200 graus por 15 minutos, virando na metade.');
r('frangoensopado', 'Frango ensopado com batata', 45, 4, ['frango', 'batata', ['tomate', 'molho'], ['cebola', 'alho']], ['cenoura', 'pimentao', 'cheiro', 'ervilha', 'mandioca', 'chuchu'],
  [[700, 'g de', 0, 'em pedaços'], [3, '', 1, 'em cubos grandes'], [2, '', 2, 'picados'], [1, '', 'cebola', 'picada'], [2, 'xícaras de', 'agua', 'quente']],
  [['Tempere o frango com sal e doure bem na panela.', 10], ['Junte cebola, alho e {2} e refogue.', 5], ['Cubra com a água quente, tampe e cozinhe em fogo baixo.', 12], ['Ponha a batata e cozinhe até ficar macia.', 15]], 'Amasse dois pedaços de batata no caldo: engrossa sem farinha.');
r('salpicao', 'Salpicão de frango', 28, 4, ['frango', ['maionese', 'creme', 'requeijao'], ['cenoura', 'milho', 'repolho']], ['batatapalha', 'presunto', 'ervilha', 'azeitona', 'cheiro', 'cebola', 'limao'],
  [[400, 'g de', 0, 'cozido e desfiado'], [4, 'colheres (sopa) de', 1], [2, '', 2]],
  [['Cozinhe o frango em água com sal até ficar macio.', 18], 'Escorra, espere esfriar e desfie.', 'Misture com {2}, {1} e o que mais tiver. Prove o sal.', 'Sirva gelado, com batata palha por cima na hora.'], 'Só misture a maionese com tudo frio e guarde na geladeira.');
r('bobo', 'Bobó cremoso', 45, 4, ['mandioca', ['frango', 'camarao'], 'lcoco', ['tomate', 'molho'], ['cebola', 'alho']], ['pimentao', 'cheiro', 'limao', 'arrozp'],
  [[500, 'g de', 0, 'sem o fio do meio'], [500, 'g de', 1], [1, 'garrafinha de', 2], [2, '', 3, 'picados'], [1, '', 'cebola', 'picada']],
  [['Cozinhe a mandioca em água com sal até desmanchar.', 20], 'Bata a mandioca com o leite de coco até virar creme.', e => e[1] === 'frango' ? ['Doure {1} com sal até não ter parte rosada. Reserve.', 8] : ['Salteie {1} com sal em fogo alto. Reserve.', 2], ['Refogue cebola, alho e {3}.', 5], ['Junte o creme e {1}, misture e aqueça sem ferver.', 4]], 'Uma colher de dendê no final dá o sabor da Bahia.');
r('carnepanela', 'Carne de panela com legumes', 60, 4, ['carne', ['batata', 'cenoura', 'mandioca'], ['cebola', 'alho'], ['tomate', 'molho']], ['cheiro', 'pimentao', 'chuchu'],
  [[700, 'g de', 0, 'em cubos grandes'], [4, '', 1, 'em pedaços'], [1, '', 'cebola', 'picada'], [2, '', 3, 'picados']],
  [['Seque a carne, tempere com sal e doure em fogo alto, em duas levas.', 10], ['Refogue cebola, alho e {3}.', 5], ['Cubra com água quente e cozinhe na pressão, contando depois que ela pegar.', 25], ['Abra só quando sair toda a pressão. Junte {1} e cozinhe sem tampa até amaciar.', 15]], 'Sem panela de pressão, conte 1 hora e meia em fogo baixo e vá repondo a água.');
r('almondega', 'Almôndegas ao molho', 35, 4, ['moida', 'ovo', ['farofa', 'aveia', 'pao', 'trigo'], ['molho', 'tomate']], ['cebola', 'alho', 'cheiro', 'parmesao', 'queijo', 'macarrao'],
  [[500, 'g de', 0], [1, '', 1], [3, 'colheres (sopa) de', 2], [1, 'sachê de', 3]],
  ['Misture a carne moída com o ovo, {2}, sal e cebola picada, se tiver. Não amasse demais.', 'Faça bolinhas do tamanho de uma noz.', ['Doure as bolinhas de todos os lados em um fio de óleo.', 8], ['Cubra com {3} e meia xícara de água, tampe e cozinhe em fogo baixo.', 15]], 'Mão molhada não gruda na hora de enrolar.');
r('bolocarne', 'Bolo de carne', 55, 5, ['moida', 'ovo', ['aveia', 'farofa', 'pao', 'trigo']], ['cebola', 'alho', 'cenoura', 'queijo', 'presunto', 'cheiro', 'molho', 'bacon'],
  [[600, 'g de', 0], [1, '', 1], [0.5, 'xícara de', 2]],
  ['Misture a carne moída, o ovo, {2}, sal e o que tiver de cebola, alho e cenoura ralada.', 'Aperte metade numa forma untada. Recheie com queijo e presunto, se tiver, e cubra com o resto.', ['Leve ao forno a 200 graus até dourar e o suco sair claro.', 40], ['Espere antes de cortar, pra não desmanchar.', 5]], 'Pincele molho de tomate nos 10 minutos finais.');
r('chili', 'Chili com feijão', 30, 4, ['moida', 'feijao', ['molho', 'tomate'], ['cebola', 'alho']], ['pimentao', 'milho', 'queijo', 'cheiro', 'wrap', 'arrozp'],
  [[400, 'g de', 0], [2, 'xícaras de', 1], [1, 'sachê de', 2], [1, '', 'cebola', 'picada']],
  [['Doure a carne moída em fogo alto até secar a água.', 8], ['Junte cebola, alho e pimentão, se tiver.', 3], ['Entre com {2} e o feijão, com um pouco do caldo.', 5], ['Cozinhe em fogo baixo até engrossar. Acerte o sal e a pimenta.', 12]], 'Um quadradinho de chocolate amargo arredonda o sabor.');
r('iscas', 'Iscas de carne com pimentão', 20, 2, ['carne', 'pimentao', 'cebola'], ['alho', 'shoyu', 'tomate', 'cheiro', 'arrozp', 'mostarda'],
  [[400, 'g de', 0, 'em tiras finas'], [1, '', 1, 'em tiras'], [1, '', 2, 'em tiras']],
  ['Seque a carne e tempere com sal.', ['Doure em fogo bem alto, sem amontoar, e reserve.', 5], ['Na mesma frigideira, salteie o pimentão e a cebola.', 6], ['Volte a carne, ponha um gole de água ou shoyu e raspe o fundo.', 2]], 'Corte contra as fibras: até carne de segunda fica macia.');
r('vacaatolada', 'Vaca atolada', 60, 4, ['carne', 'mandioca', ['cebola', 'alho'], ['tomate', 'molho']], ['cheiro', 'pimentao', 'bacon', 'couve'],
  [[600, 'g de', 0, 'em cubos'], [600, 'g de', 1, 'em pedaços'], [1, '', 'cebola', 'picada'], [2, '', 3, 'picados']],
  [['Doure a carne em fogo alto, em duas levas.', 10], ['Refogue cebola, alho e {3}.', 5], ['Cubra com água quente e cozinhe na pressão, contando depois que ela pegar.', 20], ['Abra só quando sair toda a pressão. Junte a mandioca e cozinhe até desmanchar.', 20]], 'A mandioca é que engrossa o caldo. Amasse uns pedaços.');
r('mandiocalinguica', 'Mandioca na manteiga com linguiça', 38, 3, ['mandioca', 'linguica', 'manteiga'], ['cebola', 'alho', 'cheiro', 'queijo', 'couve'],
  [[600, 'g de', 0], [300, 'g de', 1, 'em rodelas'], [2, 'colheres (sopa) de', 2]],
  [['Cozinhe a mandioca em água com sal até ficar macia, sem desmanchar.', 20], ['Enquanto isso, doure a linguiça na frigideira.', 8], ['Junte a cebola, se tiver, e refogue na gordura.', 3], ['Ponha a manteiga e a mandioca e deixe pegar cor.', 5]], 'Mandioca boa quebra fácil e é branquinha por dentro.');
r('espetinho', 'Espetinho de forno', 35, 3, [['frango', 'carne', 'linguica'], ['pimentao', 'cebola', 'abobrinha']], ['tomate', 'limao', 'shoyu', 'alho', 'farofa', 'queijo', 'cogumelo'],
  [[500, 'g de', 0, 'em cubos'], [2, '', 1, 'em quadrados']],
  [['Tempere {0} com sal, alho e limão ou shoyu. Deixe pegar gosto.', 10], 'Monte nos espetos, alternando com {1}.', ['Forno bem quente ou airfryer a 200 graus, virando na metade, até cozinhar por dentro.', 18]], 'Espeto de madeira fica 10 minutos de molho pra não queimar.');
r('feijoada', 'Feijoada rápida', 35, 4, ['feijao', 'linguica', ['bacon', 'porco'], ['alho', 'cebola']], ['couve', 'arrozp', 'farofa', 'cheiro', 'limao'],
  [[4, 'xícaras de', 0, 'com o caldo, de preferência preto'], [250, 'g de', 1, 'em rodelas'], [150, 'g de', 2, 'em cubos'], [3, 'dentes de', 'alho']],
  [['Frite {2} até dourar bem.', 8], ['Junte a linguiça e deixe pegar cor.', 6], ['Refogue alho e cebola na gordura.', 2], ['Entre com o feijão e o caldo. Fogo baixo, até engrossar.', 15]], 'Laranja em fatias e couve refogada fecham o prato.');
r('choripan', 'Choripán com vinagrete', 20, 2, ['linguica', 'pao', 'tomate', 'cebola'], ['pimentao', 'cheiro', 'limao', 'queijo', 'mostarda', 'alho'],
  [[2, '', 0], [2, '', 1], [1, '', 2, 'em cubinhos'], [0.5, '', 3, 'em cubinhos']],
  [['Cozinhe a linguiça na frigideira com um dedo de água, tampada.', 8], ['Destampe, deixe secar e doure.', 5], 'Misture num pote o tomate, a cebola, sal, óleo e limão ou vinagre.', 'Abra o pão, toste, ponha a linguiça aberta ao meio e cubra com o vinagrete.'], 'Doure também o lado de dentro da linguiça aberta: crocância garantida.');
r('abobrinharecheada', 'Abobrinha recheada', 40, 3, ['abobrinha', ['moida', 'frango', 'linguica'], 'queijo'], ['molho', 'tomate', 'cebola', 'alho', 'requeijao', 'parmesao', 'cheiro'],
  [[3, '', 0, 'ao meio, no comprido'], [300, 'g de', 1], [150, 'g de', 2, 'ralado']],
  ['Tire o miolo da abobrinha com uma colher e pique.', ['Refogue {1} com o miolo, sal e cebola, se tiver, até cozinhar por completo.', 10], 'Recheie as abobrinhas numa travessa e cubra com o queijo.', ['Leve ao forno a 200 graus até ficar macia e dourada.', 22]], 'O miolo vai junto no recheio: nada se perde.');
r('pimentaorecheado', 'Pimentão recheado', 45, 4, ['pimentao', ['moida', 'frango', 'atum'], ['arrozp', 'queijo']], ['molho', 'tomate', 'cebola', 'alho', 'cheiro', 'milho', 'azeitona'],
  [[4, '', 0], [300, 'g de', 1], [1, 'xícara de', 2]],
  ['Corte a tampa dos pimentões e tire as sementes.', e => e[1] === 'atum' ? 'Escorra {1} e misture com {2}, sal e cebola picada.' : ['Refogue {1} com sal até cozinhar por completo e misture {2}.', 10], 'Recheie e arrume em pé numa travessa, com um pouco de molho ou água no fundo.', ['Cubra com papel-alumínio e leve ao forno a 200 graus.', 20], ['Tire o papel e deixe dourar.', 10]], 'Os que param em pé sozinhos são os melhores pra rechear.');
r('batatarecheada', 'Batata recheada', 35, 2, ['batata', ['requeijao', 'queijo', 'creme'], ['bacon', 'frango', 'moida', 'atum', 'presunto', 'brocolis']], ['manteiga', 'milho', 'cheiro', 'parmesao'],
  [[2, '', 0, 'grandes, com casca'], [4, 'colheres (sopa) de', 1], [100, 'g de', 2]],
  [['Fure as batatas e cozinhe em água até amaciar. No micro-ondas são 10 minutos, virando na metade.', 20], e => !/atum|presunto/.test(e[2]) && ['Refogue {2} com sal até cozinhar por completo.', 7], 'Abra no meio, amasse o miolo com manteiga e sal e recheie com {2} e {1}.', ['Leve ao forno quente ou à airfryer só pra gratinar.', 6]], 'Casca seca e pincelada com óleo fica crocante.');
r('berinjelarecheada', 'Barquinho de berinjela', 45, 2, ['berinjela', ['moida', 'frango', 'grao', 'atum'], ['molho', 'tomate'], 'queijo'], ['cebola', 'alho', 'cheiro', 'parmesao', 'pimentao'],
  [[2, '', 0, 'ao meio, no comprido'], [250, 'g de', 1], [0.5, 'xícara de', 2], [120, 'g de', 3, 'ralado']],
  ['Risque a polpa da berinjela, salgue e pincele óleo.', ['Leve ao forno a 200 graus até amaciar.', 20], ['Refogue {1} com o miolo da berinjela e {2} até cozinhar por completo.', 10], ['Recheie as metades, cubra com o queijo e volte ao forno.', 10]], 'Salgar antes tira o amargo.');
r('bisteca', 'Bisteca com cebola e limão', 20, 2, ['porco', ['cebola', 'alho'], ['limao', 'shoyu', 'mostarda']], ['couve', 'arrozp', 'feijao', 'batata', 'cheiro'],
  [[2, '', 0], [1, '', 'cebola', 'em rodelas'], [1, '', 2]],
  ['Seque as bistecas e tempere com sal e {2}.', ['Frigideira bem quente com um fio de óleo: doure sem mexer.', 5], ['Vire e termine até não ter parte rosada por dentro. Reserve.', 5], ['Doure a cebola ou o alho no fundo que ficou e jogue por cima.', 5]], 'Dê uns cortes na gordura da borda: a bisteca não enrola.');
r('chuchucarne', 'Chuchu refogado com carne moída', 25, 3, ['chuchu', ['moida', 'linguica', 'ovo'], ['cebola', 'alho']], ['tomate', 'cheiro', 'pimentao', 'milho'],
  [[3, '', 0, 'em cubinhos'], [250, 'g de', 1], [1, '', 'cebola', 'picada']],
  [e => e[1] !== 'ovo' && ['Doure {1} até cozinhar por completo.', 8], ['Refogue a cebola ou o alho em um fio de óleo.', 3], ['Ponha o chuchu, sal e meia xícara de água. Tampe.', 10], e => e[1] === 'ovo' ? ['Quebre os ovos por cima e mexa até firmar.', 3] : ['Destampe e deixe secar um pouco.', 2]], 'Chuchu solta água: comece com pouca.');
r('empadao', 'Empadão de frango', 65, 6, ['trigo', 'manteiga', 'frango', ['requeijao', 'creme', 'milho']], ['ovo', 'azeitona', 'ervilha', 'cebola', 'alho', 'tomate', 'molho', 'palmito'],
  [[3, 'xícaras de', 0], [200, 'g de', 1, 'gelada'], [500, 'g de', 2, 'cozido e desfiado'], [1, 'copo de', 3]],
  [['Cozinhe o frango em água com sal e desfie.', 18], ['Refogue o frango com cebola e alho, se tiver, e misture {3}. Espere esfriar.', 6], 'Misture a manteiga na farinha com sal até virar farofa. Ponha 4 colheres de água gelada e una a massa.', 'Forre a forma com dois terços da massa, recheie e cubra com o resto.', ['Pincele ovo ou óleo e leve ao forno a 200 graus até dourar.', 35]], 'Massa descansada 15 minutos na geladeira não encolhe.');

/* ---------- peixe e camarão ---------- */
r('moqueca', 'Moqueca de panela', 30, 3, [['peixe', 'camarao'], 'lcoco', 'tomate', ['cebola', 'pimentao']], ['cheiro', 'limao', 'alho', 'arrozp', 'farofa'],
  [[500, 'g de', 0, 'em postas'], [1, 'garrafinha de', 1], [2, '', 2, 'em rodelas'], [1, '', 3, 'em rodelas']],
  ['Tempere {0} com sal e limão.', 'Forre a panela com metade do tomate e {3} em rodelas.', 'Ponha {0} por cima, cubra com o resto e regue com o leite de coco.', ['Tampe e cozinhe em fogo baixo, sem mexer.', 15], ['Acerte o sal e finalize com cheiro-verde, se tiver.', 2]], 'Balance a panela em vez de mexer: o peixe fica inteiro.');
r('bolinhoatum', 'Bolinho de atum', 32, 3, [['atum', 'sardinha'], ['batata', 'mandioca', 'arrozp'], 'ovo', ['trigo', 'aveia', 'farofa']], ['cebola', 'cheiro', 'limao', 'queijo', 'azeitona'],
  [[2, 'latas de', 0, 'escorrido'], [2, 'xícaras de', 1, 'cozida e amassada'], [1, '', 2], [3, 'colheres (sopa) de', 3]],
  [e => e[1] !== 'arrozp' && ['Cozinhe {1} em água com sal e amasse.', 15], 'Misture com {0}, o ovo, sal e o que tiver de cebola e cheiro-verde.', 'Junte {3} até conseguir enrolar.', ['Modele e frite em óleo quente, virando, até dourar.', 12]], 'Massa mole? Meia hora de geladeira resolve.');
r('peixeforno', 'Peixe assado com batata', 45, 3, ['peixe', 'batata', ['tomate', 'cebola', 'pimentao']], ['limao', 'alho', 'azeitona', 'cheiro'],
  [[600, 'g de', 0, 'em filés ou postas'], [3, '', 1, 'em rodelas finas'], [2, '', 2, 'em rodelas']],
  ['Tempere o peixe com sal e limão, se tiver.', ['Forre a travessa com a batata, sal e óleo. Leve ao forno a 200 graus.', 18], 'Tire a travessa e ponha o peixe e {2} por cima. Regue com óleo ou azeite.', ['Volte ao forno até o peixe soltar em lascas.', 18]], 'A batata vai antes porque demora mais que o peixe.');
r('camaraocremoso', 'Camarão cremoso', 20, 3, ['camarao', ['requeijao', 'creme', 'lcoco'], ['tomate', 'molho'], ['cebola', 'alho']], ['cheiro', 'milho', 'abobora', 'arrozp', 'queijo', 'limao'],
  [[500, 'g de', 0, 'limpo'], [1, 'copo de', 1], [2, '', 2, 'picados'], [1, '', 'cebola', 'picada']],
  [['Salteie o camarão com sal em fogo alto e reserve.', 2], ['Refogue cebola, alho e {2} até desmanchar.', 8], ['Baixe o fogo e misture {1}.', 3], ['Volte o camarão só pra aquecer.', 2]], 'Servido dentro de uma abóbora assada, vira prato de festa.');

/* ---------- ovos, legumes e milho ---------- */
r('fritada', 'Fritada de legumes', 25, 3, ['ovo', ['abobrinha', 'brocolis', 'espinafre', 'batata', 'cenoura', 'couveflor'], ['queijo', 'parmesao', 'requeijao']], ['cebola', 'tomate', 'presunto', 'bacon', 'cheiro', 'milho', 'ervilha'],
  [[6, '', 0], [2, 'xícaras de', 1, 'em cubinhos'], [100, 'g de', 2]],
  [['Refogue {1} com sal até amaciar.', 8], 'Bata os ovos com sal e {2}.', ['Despeje os ovos na frigideira e cozinhe em fogo baixo, tampado, até firmar.', 8], ['Vire com a ajuda de um prato e doure o outro lado.', 4]], 'Fogo baixo e tampa: cresce e não queima embaixo.');
r('sufle', 'Suflê de queijo', 40, 3, ['ovo', 'leite', 'trigo', ['queijo', 'parmesao']], ['manteiga', 'milho', 'espinafre', 'brocolis', 'cenoura', 'presunto'],
  [[4, '', 0, 'claras e gemas separadas'], [1, 'xícara de', 1], [2, 'colheres (sopa) de', 2], [150, 'g de', 3, 'ralado']],
  [['Cozinhe o leite com a farinha, mexendo, até engrossar.', 5], 'Fora do fogo, misture as gemas, {3} e sal.', 'Bata as claras em neve e junte com delicadeza.', ['Leve ao forno a 200 graus, numa forma untada, sem abrir a porta.', 25]], 'Sirva assim que sair: ele murcha em minutos.');
r('virado', 'Virado à paulista', 35, 2, ['feijao', ['farofa', 'fuba'], ['porco', 'linguica', 'carne'], 'ovo'], ['couve', 'arrozp', 'bacon', 'alho', 'cebola', 'banana'],
  [[2, 'xícaras de', 0, 'com caldo'], [0.5, 'xícara de', 1], [2, '', 2], [2, '', 3]],
  [['Frite {2} até dourar e cozinhar por dentro. Reserve.', 10], ['Refogue alho e cebola, se tiver, e junte o feijão.', 4], ['Ponha {1} aos poucos, mexendo, até virar um pirão mole.', 4], ['Frite os ovos.', 3], 'Monte o prato com o virado, {2} e o ovo por cima.'], 'Banana frita e couve completam o prato de segunda-feira.');
r('cuscuzpaulista', 'Cuscuz paulista', 30, 6, ['flocao', ['sardinha', 'atum', 'frango'], ['tomate', 'molho'], ['ervilha', 'milho']], ['ovo', 'azeitona', 'palmito', 'cebola', 'alho', 'pimentao', 'cheiro'],
  [[2, 'xícaras de', 0], [2, 'latas de', 1], [3, '', 2, 'picados'], [1, 'lata de', 3], [2, 'xícaras de', 'agua']],
  [['Refogue cebola, alho e {2} com sal.', 6], ['Junte {1}, {3} e a água. Deixe ferver.', 5], ['Ponha o flocão aos poucos, mexendo, até soltar do fundo.', 5], ['Aperte numa forma untada e decorada com tomate. Espere esfriar e desenforme.', 10]], 'Rodelas de ovo e tomate no fundo da forma aparecem em cima.');
r('polenta', 'Polenta cremosa com molho', 30, 3, [['fuba', 'flocao'], ['moida', 'linguica', 'frango', 'cogumelo'], ['molho', 'tomate']], ['queijo', 'parmesao', 'manteiga', 'cebola', 'alho', 'cheiro'],
  [[1, 'xícara de', 0], [300, 'g de', 1], [1, 'sachê de', 2], [4, 'xícaras de', 'agua']],
  [['Doure {1} até cozinhar por completo.', 8], ['Junte {2} e deixe apurar.', 8], 'Dissolva {0} em 1 xícara da água fria.', ['Em outra panela, ferva o resto da água com sal, junte a mistura e mexa até engrossar.', 12], 'Sirva a polenta mole com o molho por cima.'], 'Dissolver na água fria é o segredo contra pelotas.');
r('aboboracarne', 'Abóbora com carne moída', 30, 3, ['abobora', 'moida', ['cebola', 'alho']], ['cheiro', 'queijo', 'tomate', 'couve', 'pimentao'],
  [[500, 'g de', 0, 'em cubos'], [300, 'g de', 1], [1, '', 'cebola', 'picada']],
  [['Doure a carne moída até secar a água.', 8], ['Junte cebola e alho.', 3], ['Entre com a abóbora, sal e meia xícara de água. Tampe.', 14], ['Destampe e deixe secar um pouco.', 3]], 'Abóbora cabotiá pode ir com casca: amacia e não desmancha.');
r('gratinado', 'Legumes gratinados', 35, 3, [['couveflor', 'brocolis', 'chuchu', 'batata'], 'leite', 'trigo', ['queijo', 'parmesao']], ['manteiga', 'presunto', 'bacon', 'cebola', 'requeijao'],
  [[500, 'g de', 0, 'em pedaços'], [2, 'xícaras de', 1], [2, 'colheres (sopa) de', 2], [150, 'g de', 3, 'ralado']],
  [['Cozinhe {0} em água com sal, sem deixar mole. Escorra.', 7], ['Engrosse o leite com a farinha, mexendo sempre. Acerte o sal.', 6], 'Numa travessa, cubra {0} com o molho e {3}.', ['Leve ao forno a 220 graus até dourar.', 15]], 'Escorra muito bem: água no fundo estraga o creme.');
r('batatagratinada', 'Batata gratinada com creme', 50, 4, ['batata', 'creme', ['queijo', 'parmesao']], ['alho', 'presunto', 'bacon', 'cebola', 'leite'],
  [[5, '', 0, 'em rodelas finas'], [1, 'caixinha de', 1], [150, 'g de', 2, 'ralado']],
  [['Cozinhe as rodelas de batata em água com sal.', 5], 'Escorra. Tempere o creme de leite com sal e alho, se tiver.', 'Monte camadas de batata, creme e queijo numa travessa.', ['Leve ao forno a 200 graus até a faca entrar fácil e dourar.', 35]], 'Quanto mais fina a rodela, mais cremosa fica.');
r('rosti', 'Batata rosti recheada', 30, 2, ['batata', ['queijo', 'requeijao'], ['presunto', 'bacon', 'frango', 'linguica']], ['manteiga', 'cebola', 'cheiro', 'parmesao'],
  [[3, '', 0], [100, 'g de', 1], [80, 'g de', 2, 'picado']],
  [['Cozinhe as batatas com casca em água até ficarem quase macias.', 10], 'Espere esfriar e rale no ralo grosso. Tempere com sal.', e => /frango|linguica/.test(e[2]) && ['Refogue {2} até cozinhar por completo.', 7], ['Aperte metade da batata na frigideira untada, ponha {2} e {1} e cubra com o resto.', 8], ['Vire com um prato e doure o outro lado.', 7]], 'Batata pré-cozida e fria rala sem virar papa.');

/* ---------- saladas ---------- */
r('caesar', 'Salada Caesar de casa', 20, 2, ['alface', ['frango', 'ovo', 'atum'], ['pao', 'paoforma'], ['parmesao', 'queijo']], ['maionese', 'limao', 'alho', 'bacon', 'mostarda'],
  [[1, 'pé de', 0], [250, 'g de', 1, 'em tiras'], [1, '', 2, 'em cubos'], [4, 'colheres (sopa) de', 3]],
  [e => ({ frango: ['Grelhe {1} com sal até não ter parte rosada.', 9], ovo: ['Cozinhe os ovos em água fervendo e corte.', 10] })[e[1]] || 'Escorra bem {1}.', ['Toste o pão em cubos na frigideira com um fio de óleo.', 5], 'Misture num pote 2 colheres de maionese, limão, alho amassado e metade do queijo.', 'Envolva as folhas secas no molho e monte com o resto por cima.'], 'Tempere só na hora: a folha murcha rápido.');
r('saladamacarrao', 'Salada de macarrão', 22, 4, ['macarrao', ['atum', 'presunto', 'frango', 'queijo'], ['tomate', 'cenoura', 'milho', 'ervilha']], ['maionese', 'azeitona', 'cebola', 'cheiro', 'limao', 'pepino', 'palmito'],
  [[250, 'g de', 0, 'curto'], [1, 'lata de', 1, 'escorrido'], [2, '', 2]],
  [['Cozinhe o macarrão em água com sal, escorra e passe na água fria.', 9], 'Misture o macarrão com {1}, {2} e o que mais tiver.', 'Tempere com azeite, limão e sal, ou com maionese.', ['Deixe na geladeira antes de servir.', 10]], 'Rende marmita: fica melhor no dia seguinte.');
r('saladalentilha', 'Salada morna de lentilha', 30, 3, ['lentilha', ['tomate', 'cenoura', 'pepino', 'pimentao'], ['cebola', 'alho']], ['limao', 'cheiro', 'ovo', 'queijo', 'azeitona', 'atum', 'espinafre'],
  [[1, 'xícara de', 0], [2, '', 1, 'em cubinhos'], [0.5, '', 'cebola', 'bem picada'], [4, 'xícaras de', 'agua']],
  [['Cozinhe a lentilha em água, sem sal, até ficar macia e inteira.', 20], 'Escorra bem e tempere ainda quente com sal, limão e azeite.', 'Misture {1} e a cebola.', 'Finalize com cheiro-verde, ovo ou queijo, se tiver.'], 'O sal só no final: antes, a casca endurece.');
r('saladafeijao', 'Salada de feijão com atum', 12, 2, ['feijao', ['atum', 'sardinha', 'ovo'], ['tomate', 'pepino', 'milho'], ['cebola', 'cheiro']], ['limao', 'azeitona', 'pimentao', 'alface'],
  [[2, 'xícaras de', 0, 'escorrido e lavado'], [1, 'lata de', 1, 'escorrido'], [2, '', 2, 'em cubinhos'], [0.5, '', 'cebola', 'em fatias finas']],
  ['Lave o feijão rapidamente e escorra bem.', e => e[1] === 'ovo' && ['Cozinhe os ovos em água fervendo e pique.', 10], 'Misture com {1}, {2} e a cebola.', ['Tempere com limão ou vinagre, óleo e sal. Espere pegar gosto.', 5]], 'Cebola na água gelada por 5 minutos perde a ardência.');
r('homus', 'Homus com pão quente', 12, 3, ['grao', 'alho', 'limao', ['pao', 'paoforma', 'wrap']], ['cheiro', 'tomate', 'pepino', 'cenoura', 'azeitona', 'ovo'],
  [[2, 'xícaras de', 0, 'cozido'], [1, 'dentes de', 1], [1, '', 2], [3, '', 3]],
  ['Lave o grão-de-bico e guarde meia xícara de água pra bater junto.', ['Bata tudo com alho, suco do limão, sal e 3 colheres de azeite, pingando a água, até ficar liso.', 4], ['Toste {3} na frigideira.', 3], 'Sirva com azeite por cima e legumes em palitos.'], 'Uma colher de tahine, a pasta de gergelim, deixa com gosto de restaurante.');

/* ---------- sopas ---------- */
r('sopacebola', 'Sopa de cebola gratinada', 45, 2, ['cebola', 'manteiga', ['pao', 'paoforma'], ['queijo', 'parmesao']], ['alho', 'trigo', 'leite', 'cheiro'],
  [[5, '', 0, 'em fatias finas'], [2, 'colheres (sopa) de', 1], [2, '', 2, 'em fatias'], [100, 'g de', 3, 'ralado'], [4, 'xícaras de', 'agua', 'ou caldo']],
  [['Cozinhe a cebola na manteiga, em fogo baixo, até ficar bem marrom.', 25], ['Junte água ou caldo, sal e deixe ferver.', 10], 'Toste o pão até ficar crocante.', ['Ponha a sopa em tigelas de forno, com o pão e {3} por cima, e gratine.', 5]], 'Não apresse a cebola: é ela que faz o caldo.');
r('sopaervilha', 'Creme de ervilha com bacon', 30, 3, ['ervilha', ['bacon', 'linguica'], ['batata', 'cebola']], ['alho', 'creme', 'cheiro', 'pao', 'queijo'],
  [[2, 'xícaras de', 0], [100, 'g de', 1, 'picado'], [2, '', 2, 'em cubos'], [4, 'xícaras de', 'agua']],
  [['Frite {1} até ficar crocante. Separe um pouco para o final.', 6], ['Refogue {2} na gordura.', 4], ['Junte a ervilha e a água e cozinhe até amaciar.', 14], 'Bata tudo até ficar liso e acerte o sal.', ['Volte ao fogo só pra aquecer e sirva com o crocante por cima.', 2]], 'Com ervilha seca partida, conte 40 minutos de panela.');
r('cremedemilho', 'Creme de milho com frango', 30, 3, ['milho', 'frango', ['leite', 'creme'], ['cebola', 'alho']], ['trigo', 'queijo', 'cheiro', 'batata', 'requeijao'],
  [[2, 'latas de', 0, 'escorrido'], [300, 'g de', 1, 'em cubinhos'], [2, 'xícaras de', 2], [1, '', 'cebola', 'picada']],
  [['Tempere o frango com sal e doure até não ter parte rosada.', 9], ['Refogue a cebola ou o alho.', 3], 'Bata metade do milho com {2} no liquidificador.', ['Junte tudo na panela, com o resto do milho, e mexa até engrossar.', 10]], 'Uma colher de farinha dissolvida no leite engrossa mais.');
r('sopatomate', 'Sopa de tomate com queijo quente', 30, 2, [['tomate', 'molho'], ['cebola', 'alho'], ['pao', 'paoforma'], 'queijo'], ['creme', 'manteiga', 'cheiro', 'batata'],
  [[6, '', 0, 'maduros'], [1, '', 'cebola', 'picada'], [2, '', 2], [100, 'g de', 3, 'em fatias'], [2, 'xícaras de', 'agua']],
  [['Refogue a cebola ou o alho em um fio de óleo.', 3], ['Junte {0}, a água e sal. Tampe.', 12], 'Bata tudo até ficar liso. Um pouco de creme de leite suaviza.', ['Monte o pão com queijo e doure na frigideira, dos dois lados.', 6], 'Sirva pra mergulhar o queijo quente na sopa.'], 'Uma pitada de açúcar corta a acidez.');
r('caldomandioca', 'Caldo de mandioca', 40, 4, ['mandioca', ['linguica', 'bacon', 'carne', 'frango'], ['alho', 'cebola']], ['cheiro', 'couve', 'pimentao', 'queijo', 'tomate'],
  [[600, 'g de', 0], [200, 'g de', 1, 'em cubinhos'], [3, 'dentes de', 'alho'], [6, 'xícaras de', 'agua']],
  [['Cozinhe a mandioca na água com sal até desmanchar.', 22], ['Frite {1} até dourar e cozinhar por completo.', 8], ['Refogue o alho ou a cebola na gordura.', 2], 'Bata a mandioca com a água do cozimento.', ['Junte tudo na panela e deixe ferver.', 4]], 'Dia frio, caneca na mão e cheiro-verde por cima.');

/* ---------- pão, massa rápida e tigela ---------- */
r('bauru', 'Bauru de frigideira', 10, 1, [['pao', 'paoforma'], 'queijo', ['carne', 'presunto'], 'tomate'], ['alface', 'maionese', 'manteiga', 'ovo'],
  [[1, '', 0], [3, 'fatias de', 1], [3, 'fatias de', 2, 'finas'], [3, 'rodelas de', 3]],
  [e => e[2] === 'carne' ? ['Doure a carne em fogo alto, com sal.', 4] : ['Passe o presunto na frigideira quente.', 1], ['Ponha o queijo por cima, um pingo de água na frigideira e tampe até derreter.', 2], 'Abra o pão, toste e monte com o tomate e sal.'], 'Tire um pouco do miolo do pão: cabe mais recheio.');
r('natural', 'Sanduíche natural', 12, 2, [['paoforma', 'pao', 'wrap'], ['frango', 'atum', 'ovo', 'presunto'], ['maionese', 'requeijao', 'creme'], ['cenoura', 'alface', 'tomate']], ['milho', 'azeitona', 'cheiro', 'queijo', 'mostarda', 'pepino'],
  [[4, 'fatias de', 0], [150, 'g de', 1, 'cozido e desfiado'], [2, 'colheres (sopa) de', 2], [1, '', 3]],
  ['Misture {1} com {2}, sal e o que tiver de milho ou azeitona.', 'Rale ou corte {3} bem fininho.', ['Toste {0} de leve, se quiser.', 2], ['Monte, aperte e corte ao meio. Gelado fica melhor.', 3]], 'Papel-filme bem apertado segura tudo até a hora de comer.');
r('paoovo', 'Pão com ovo turbinado', 8, 1, [['pao', 'paoforma'], 'ovo', ['queijo', 'requeijao']], ['tomate', 'alface', 'bacon', 'presunto', 'maionese', 'manteiga', 'cheiro'],
  [[1, '', 0], [2, '', 1], [2, 'fatias de', 2]],
  [['Toste o pão na frigideira com manteiga.', 2], ['Frite os ovos. Fure a gema, se gostar bem passada.', 3], ['Ponha {2} por cima e tampe até derreter.', 1], 'Monte com o que mais tiver.'], 'Ovo mexido com um pingo de leite também fica ótimo aqui.');
r('bruschetta', 'Bruschetta de tomate', 12, 2, ['pao', 'tomate', ['alho', 'cebola']], ['queijo', 'parmesao', 'cheiro', 'presunto', 'azeitona'],
  [[2, '', 0, 'em fatias'], [2, '', 1, 'em cubinhos'], [1, 'dentes de', 'alho']],
  ['Tempere o tomate com sal e azeite e deixe escorrer um pouco.', ['Toste o pão dos dois lados na frigideira.', 4], 'Esfregue o alho no pão quente.', ['Cubra com o tomate e queijo, se tiver. Leve ao forno só pra aquecer.', 4]], 'Pão amanhecido é o certo pra essa receita.');
r('pizzafrig', 'Pizza de frigideira', 30, 2, ['trigo', ['leite', 'creme'], ['molho', 'tomate'], 'queijo'], ['presunto', 'linguica', 'milho', 'azeitona', 'cebola', 'atum', 'frango', 'cogumelo'],
  [[1.5, 'xícaras de', 0], [0.5, 'xícara de', 1], [1, 'colher (sopa) de', 'oleo'], [1, 'colher (chá) de', 'fermento'], [0.5, 'xícara de', 2], [150, 'g de', 3, 'ralado']],
  ['Misture a farinha, o fermento e uma pitada de sal. Junte {1} e o óleo até dar ponto de abrir.', ['Deixe a massa descansar coberta.', 10], ['Abra fina e asse um lado em fogo baixo, na frigideira tampada.', 4], ['Vire, ponha {2}, o queijo e o que tiver. Tampe até derreter.', 5]], 'Fogo baixo: a massa assa por dentro antes de queimar.');
r('esfiha', 'Esfiha aberta', 45, 3, ['trigo', 'moida', 'tomate', 'cebola'], ['limao', 'leite', 'cheiro', 'queijo', 'alho'],
  [[2, 'xícaras de', 0], [300, 'g de', 1], [1, '', 2, 'bem picado'], [1, '', 3, 'bem picada'], [1, 'colher (sopa) de', 'fermento'], [0.75, 'xícara de', 'agua', 'morna']],
  ['Misture a farinha, o fermento, sal, a água morna e 2 colheres de óleo até a massa ficar lisa.', ['Deixe a massa descansar coberta.', 15], 'Esprema o tomate e a cebola picados e misture com a carne moída crua, sal e limão.', 'Abra discos na assadeira, ponha o recheio fino e deixe a borda livre.', ['Leve ao forno a 220 graus até dourar a borda e cozinhar a carne.', 18]], 'Recheio espremido não encharca a massa.');
r('quesadilla', 'Quesadilla', 12, 2, ['wrap', 'queijo', ['frango', 'feijao', 'presunto', 'milho', 'moida']], ['tomate', 'cebola', 'pimentao', 'requeijao', 'cheiro', 'limao'],
  [[4, '', 0], [150, 'g de', 1, 'ralado'], [1, 'xícara de', 2]],
  [e => /moida|frango/.test(e[2]) && ['Refogue {2} com sal até cozinhar por completo.', 8], 'Espalhe o queijo e {2} em metade do pão folha e dobre.', ['Doure na frigideira seca, virando, até derreter.', 5]], 'Corte em triângulos e sirva com tomate picado e limão.');
r('burrito', 'Burrito de feijão e carne', 20, 2, ['wrap', 'feijao', ['moida', 'frango', 'carne', 'linguica'], ['queijo', 'requeijao']], ['arrozp', 'tomate', 'alface', 'milho', 'pimentao', 'cebola', 'cheiro'],
  [[2, '', 0], [1, 'xícara de', 1, 'escorrido'], [200, 'g de', 2], [80, 'g de', 3]],
  [['Refogue {2} com sal até cozinhar por completo.', 8], ['Junte o feijão e amasse de leve até secar.', 4], ['Aqueça o pão folha na frigideira, 20 segundos de cada lado.', 1], 'Recheie no meio com {3} e o que mais tiver. Dobre as pontas e enrole.', ['Doure a emenda na frigideira pra fechar.', 2]], 'Pouco recheio, bem no centro: cheio demais, abre.');
r('pastelforno', 'Pastel assado', 25, 3, ['pastel', ['queijo', 'moida', 'frango', 'presunto', 'palmito']], ['tomate', 'requeijao', 'azeitona', 'milho', 'cebola', 'ovo', 'cheiro'],
  [[12, 'discos de', 0], [250, 'g de', 1]],
  [e => /moida|frango/.test(e[1]) && ['Refogue {1} com sal até cozinhar e secar. Espere esfriar.', 10], 'Ponha uma colher de recheio em cada disco, molhe a borda e feche com um garfo.', 'Arrume na assadeira e pincele ovo batido ou óleo.', ['Leve ao forno a 200 graus até dourar.', 15]], 'Recheio frio não fura a massa.');
r('paoqueijo', 'Pão de queijo de frigideira', 10, 1, ['tapioca', 'ovo', ['queijo', 'parmesao'], ['requeijao', 'leite', 'creme']], ['cheiro', 'presunto', 'manteiga'],
  [[4, 'colheres (sopa) de', 0], [1, '', 1], [0.5, 'xícara de', 2], [1, 'colheres (sopa) de', 3]],
  ['Misture a goma, o ovo, {2}, {3} e uma pitada de sal até virar um creme.', ['Despeje na frigideira untada, em fogo baixo, e tampe.', 4], ['Vire e doure o outro lado.', 3]], 'Fogo baixo do começo ao fim. É ele que deixa puxa-puxa.');
r('gyudon', 'Arroz com carne acebolada e ovo', 20, 2, ['arrozp', 'carne', 'cebola', ['shoyu', 'molho']], ['ovo', 'cheiro', 'alho', 'pimentao', 'repolho'],
  [[3, 'xícaras de', 0], [300, 'g de', 1, 'em fatias finas'], [2, '', 2, 'em tiras'], [3, 'colheres (sopa) de', 3]],
  [['Refogue a cebola com {3}, meia xícara de água e 1 colher (chá) de açúcar.', 7], ['Junte a carne em fatias e cozinhe em fogo alto.', 4], ['Se tiver ovo, quebre por cima e tampe até firmar.', 3], 'Sirva sobre o arroz quente, com o caldinho.'], 'Carne meio congelada corta em fatias bem finas.');
r('teriyaki', 'Frango teriyaki', 25, 2, ['frango', 'shoyu', ['alho', 'cebola']], ['arrozp', 'brocolis', 'cenoura', 'limao', 'pimentao'],
  [[400, 'g de', 0, 'em cubos'], [4, 'colheres (sopa) de', 1], [2, 'dentes de', 'alho']],
  [['Doure o frango em um fio de óleo até não ter parte rosada.', 10], 'Misture num pote o shoyu, o alho, 2 colheres de açúcar e 4 de água.', ['Despeje na frigideira e deixe borbulhar até virar uma calda brilhante.', 5]], 'Desligue quando a calda cobrir a colher. Um minuto a mais e ela endurece.');
r('poke', 'Tigela de arroz com atum', 10, 1, ['arrozp', ['atum', 'sardinha', 'frango', 'ovo'], ['pepino', 'cenoura', 'tomate', 'repolho'], ['shoyu', 'limao', 'maionese']], ['milho', 'cebola', 'cheiro', 'alface', 'ervilha'],
  [[1.5, 'xícaras de', 0], [1, 'lata de', 1, 'escorrido'], [1, '', 2, 'em tirinhas'], [1, 'colheres (sopa) de', 3]],
  [['Aqueça o arroz com um pingo de água.', 2], 'Tempere {1} com {3}.', ['Corte {2} bem fino.', 2], 'Monte na tigela: arroz embaixo, o resto em cima, cada cor num canto.'], 'Amendoim ou gergelim por cima dá crocância.');

/* ---------- leves e com proteína, pro dia a dia de quem treina ---------- */
const leve = (...x) => { r(...x); R.at(-1).fit = true; }, lanche = (...x) => { leve(...x); R.at(-1).quando = 'lanche'; }; // lanche: café da manhã e tarde, não entra na janta
leve('marmita', 'Marmita de frango grelhado', 25, 2, ['frango', ['batatadoce', 'integral', 'arrozp', 'mandioca'], ['brocolis', 'couveflor', 'cenoura', 'abobrinha']], ['alho', 'limao', 'cheiro', 'azeitona'],
  [[300, 'g de', 0, 'em filés'], [300, 'g de', 1], [2, 'xícaras de', 2], [2, 'dentes de', 'alho'], [1, '', 'limao']],
  [e => /batatadoce|mandioca/.test(e[1]) && ['Cozinhe {1} em pedaços, em água com sal, até o garfo entrar.', 14], 'Tempere o frango com sal, alho e o caldo do limão.', ['Grelhe em fogo alto, sem mexer, até dourar dos dois lados.', 8], ['Na mesma frigideira, salteie {2} com um fio de óleo e uma colher de água, tampado.', 4], 'Monte no prato ou no pote. Na geladeira dura três dias.'], 'Faça em dobro no domingo e congele o frango já pronto.');
leve('abobrinhafrango', 'Espaguete de abobrinha', 20, 2, ['abobrinha', ['frango', 'moida', 'camarao', 'atum'], ['molho', 'tomate']], ['alho', 'cebola', 'parmesao', 'cheiro', 'cogumelo'],
  [[2, '', 0, 'em fios'], [300, 'g de', 1, 'em cubos'], [1, 'xícara de', 2], [2, 'dentes de', 'alho', 'picados']],
  ['Passe a abobrinha no descascador ou no ralo grosso, no comprido, pra virar fios. Salgue e deixe escorrer.', ['Doure {1} com o alho em um fio de óleo.', 7], ['Junte {2} e deixe encorpar.', 6], ['Entre com a abobrinha só no fim, em fogo alto, e mexa.', 2]], 'Abobrinha demais no fogo solta água. Dois minutos bastam.');
leve('couveflorarroz', 'Arroz de couve-flor com ovo', 15, 2, ['couveflor', 'ovo', ['cenoura', 'ervilha', 'frango', 'brocolis']], ['shoyu', 'alho', 'cebola', 'cheiro', 'presunto'],
  [[4, 'xícaras de', 0, 'ralada'], [3, '', 1], [1, 'xícara de', 2, 'em cubinhos'], [2, 'dentes de', 'alho', 'picados'], [2, 'colheres (sopa) de', 'shoyu']],
  ['Rale a couve-flor crua ou bata no liquidificador em pulsos, até parecer arroz.', ['Refogue o alho e {2} em um fio de óleo.', 5], ['Empurre pro canto, quebre os ovos e mexa até firmar.', 2], ['Junte a couve-flor e o shoyu e mexa em fogo alto.', 4]], 'Não tampe a panela: o vapor deixa mole.');
leve('escondidinhodoce', 'Escondidinho de batata-doce', 35, 3, ['batatadoce', ['frango', 'moida', 'atum']], ['cebola', 'alho', 'requeijao', 'queijo', 'tomate', 'cheiro'],
  [[600, 'g de', 0, 'em pedaços'], [400, 'g de', 1, 'cozido e desfiado'], [1, '', 'cebola', 'picada'], [2, 'dentes de', 'alho', 'picados']],
  [['Cozinhe a batata-doce em água com sal até desmanchar.', 16], ['Refogue a cebola e o alho, junte {1} e tempere bem.', 7], 'Amasse a batata-doce com um pouco da água do cozimento, até virar purê.', ['Ponha {1} na travessa, cubra com o purê e leve ao forno a 200 graus pra dourar.', 10]], 'Congela bem em potinhos de uma porção.');
leve('coxinhadoce', 'Coxinha assada de batata-doce', 45, 4, ['batatadoce', 'frango', ['aveia', 'farofa']], ['cebola', 'alho', 'requeijao', 'cheiro'],
  [[500, 'g de', 0], [300, 'g de', 1, 'cozido e desfiado'], [1, 'xícara de', 2, 'em flocos finos'], [1, '', 'cebola', 'picada']],
  [['Cozinhe a batata-doce em água, escorra bem e amasse com sal.', 18], ['Refogue a cebola, junte o frango e tempere.', 5], 'Numa tigela, misture o purê com metade de {2}, até dar pra modelar com a mão úmida.', 'Abra na palma, recheie com o frango, feche em gota e passe no resto de {2}.', ['Asse a 200 graus até firmar e dourar.', 20]], 'Purê muito mole? Leve à geladeira meia hora antes de modelar.');
leve('burgermagro', 'Hambúrguer no prato com salada', 15, 2, ['moida', ['alface', 'repolho', 'espinafre'], 'tomate'], ['cebola', 'queijo', 'iogurte', 'mostarda', 'pepino', 'ovo'],
  [[300, 'g de', 0], [3, 'xícaras de', 1, 'em tiras'], [2, '', 2, 'em rodelas'], [1, '', 'cebola', 'em rodelas']],
  ['Tempere a carne com sal, molde dois discos altos e aperte o meio com o dedo.', ['Grelhe em frigideira bem quente, quatro minutos de cada lado, até não ficar rosa no meio.', 8], 'Arrume {1}, o tomate e a cebola no prato, com limão e um fio de azeite.', 'Ponha o hambúrguer por cima. Com queijo, tampe um minuto pra derreter.'], 'Molho rápido: iogurte, mostarda e uma pitada de sal.');
leve('wrapfrango', 'Wrap leve recheado', 12, 2, ['wrap', ['frango', 'atum', 'ovo'], ['alface', 'repolho', 'espinafre'], ['iogurte', 'ricota', 'requeijao']], ['tomate', 'cenoura', 'pepino', 'milho', 'cebola'],
  [[2, '', 0], [200, 'g de', 1, 'cozido e desfiado'], [1, 'xícara de', 2, 'em tiras'], [4, 'colheres (sopa) de', 3]],
  [e => e[1] === 'ovo' ? 'Pique os ovos cozidos e misture com {3}, sal e pimenta.' : 'Misture {1} com {3}, sal e pimenta.', ['Aqueça o pão folha na frigideira seca, só pra ficar macio.', 1], 'Espalhe o recheio em uma faixa, cubra com {2} e enrole apertado, dobrando as pontas.', ['Sele na frigideira com a emenda pra baixo.', 2]], 'Enrole no papel-alumínio pra levar.');
leve('peixepapelote', 'Peixe no papel-alumínio', 30, 2, ['peixe', ['abobrinha', 'batata', 'cenoura', 'brocolis'], ['tomate', 'pimentao']], ['cebola', 'limao', 'alho', 'cheiro', 'azeitona'],
  [[4, 'filés de', 0], [2, 'xícaras de', 1, 'em rodelas finas'], [2, '', 2, 'em rodelas'], [1, '', 'limao']],
  ['Tempere o peixe com sal e limão.', 'Em cada folha de papel-alumínio, faça uma cama com {1} e {2}. Ponha o peixe por cima e um fio de azeite.', ['Feche bem, sem apertar, e leve ao forno a 200 graus.', 22], 'Abra com cuidado, que sai vapor quente.'], 'Batata e cenoura precisam ir bem fininhas pra cozinhar no mesmo tempo.');
leve('sopaleve', 'Sopa leve de frango com legumes', 30, 4, ['frango', ['chuchu', 'abobrinha', 'abobora', 'couveflor'], ['cenoura', 'repolho', 'couve']], ['cebola', 'alho', 'tomate', 'cheiro', 'milho', 'aveia'],
  [[400, 'g de', 0, 'em cubos'], [2, 'xícaras de', 1, 'em cubos'], [2, 'xícaras de', 2, 'em pedacinhos'], [1, '', 'cebola', 'picada'], [1.2, 'litro de', 'agua']],
  [['Doure o frango com a cebola em um fio de óleo.', 7], ['Junte {1}, {2}, a água e sal. Deixe cozinhar em fogo médio.', 18], 'Amasse uma parte dos legumes na beira da panela pra engrossar.', ['Finalize com cheiro-verde, se tiver.', 1]], 'Duas colheres de aveia engrossam sem mudar o gosto.');
leve('muffinovo', 'Muffin de ovo com legumes', 25, 3, ['ovo', ['espinafre', 'brocolis', 'tomate', 'cogumelo'], ['queijo', 'ricota', 'presunto']], ['cebola', 'cheiro', 'milho', 'pimentao'],
  [[6, '', 0], [1, 'xícara de', 1, 'picado'], [80, 'g de', 2, 'picado']],
  ['Ligue o forno a 180 graus e unte seis forminhas com um pouco de óleo.', 'Bata os ovos com sal e pimenta.', 'Divida {1} e {2} nas forminhas e cubra com o ovo.', ['Asse até firmar e inchar.', 18]], 'Dura três dias na geladeira. É só esquentar 30 segundos.');
leve('crepiocaforte', 'Crepioca com recheio cremoso', 12, 1, ['ovo', 'tapioca', ['frango', 'atum', 'presunto'], ['ricota', 'requeijao', 'queijo']], ['tomate', 'cheiro', 'espinafre', 'milho'],
  [[2, '', 0], [2, 'colheres (sopa) de', 1], [100, 'g de', 2, 'cozido e desfiado'], [2, 'colheres (sopa) de', 3]],
  ['Bata os ovos com a goma e uma pitada de sal.', ['Despeje na frigideira untada, em fogo médio, e vire quando soltar.', 4], 'Num pote, misture {2} com {3} e tempere.', ['Recheie, dobre e aqueça os dois lados.', 2]], 'Sem goma, use duas colheres de aveia bem fina.');
leve('pizzaaveia', 'Pizza de aveia na frigideira', 15, 1, ['aveia', 'ovo', ['molho', 'tomate'], ['queijo', 'ricota']], ['presunto', 'frango', 'cebola', 'azeitona', 'milho', 'cogumelo'],
  [[4, 'colheres (sopa) de', 0, 'em flocos finos'], [2, '', 1], [3, 'colheres (sopa) de', 2], [60, 'g de', 3, 'em fatias']],
  ['Bata a aveia, os ovos e uma pitada de sal com um garfo.', ['Espalhe na frigideira untada e deixe firmar em fogo baixo.', 4], 'Vire. Espalhe {2} e cubra com {3}.', ['Tampe até derreter.', 3]], 'Orégano no final muda tudo.');
leve('saladapote', 'Salada no pote pra levar', 15, 2, [['frango', 'atum', 'ovo'], ['grao', 'lentilha', 'feijao', 'milho'], ['tomate', 'cenoura', 'pepino'], ['alface', 'repolho', 'espinafre']], ['cebola', 'azeitona', 'queijo', 'limao', 'iogurte'],
  [[200, 'g de', 0, 'cozido e desfiado'], [1, 'xícara de', 1, 'cozido e escorrido'], [2, '', 2, 'picados'], [3, 'xícaras de', 3, 'rasgada'], [1, '', 'limao']],
  ['No fundo de dois potes de vidro, ponha limão, azeite e sal.', 'Vá em camadas: {1}, {2}, depois {0}.', 'Termine com {3} até a boca do pote. A folha tem que estar bem seca.', 'Tampe e guarde na geladeira. Na hora de comer, vire e chacoalhe.'], 'Folha longe do molho não murcha. Dura até três dias.');
leve('purefrango', 'Frango desfiado com purê', 30, 3, ['frango', ['abobora', 'batatadoce', 'couveflor', 'mandioca']], ['cebola', 'alho', 'tomate', 'requeijao', 'cheiro'],
  [[400, 'g de', 0, 'cozido e desfiado'], [600, 'g de', 1, 'em pedaços'], [1, '', 'cebola', 'picada'], [2, 'dentes de', 'alho', 'picados']],
  [['Cozinhe {1} no vapor ou em pouca água com sal, até amassar fácil.', 15], ['Doure a cebola e o alho, junte o frango e tempere.', 7], 'Escorra bem e amasse {1} com sal e um fio de azeite.', 'Sirva o frango por cima do purê.'], 'Escorra bem a abóbora: purê aguado é pressa.');
leve('integraltigela', 'Arroz com frango e legumes', 20, 2, [['integral', 'arrozp'], ['frango', 'carne', 'ovo'], ['brocolis', 'cenoura', 'ervilha', 'repolho']], ['alho', 'cebola', 'shoyu', 'cheiro', 'milho'],
  [[2, 'xícaras de', 0], [250, 'g de', 1, 'em cubos'], [2, 'xícaras de', 2, 'picado'], [2, 'dentes de', 'alho', 'picados']],
  [e => e[1] === 'ovo' ? ['Mexa os ovos com o alho em um fio de óleo e reserve.', 3] : ['Doure {1} com o alho em um fio de óleo.', 7], ['Junte {2} e uma colher de água, tampe e deixe no ponto.', 4], ['Entre com o arroz, misture e aqueça.', 3]], 'Congele o arroz integral pronto em saquinhos de uma xícara.');
leve('bolinholentilha', 'Bolinho de lentilha assado', 40, 3, ['lentilha', ['aveia', 'farofa'], ['cenoura', 'cebola', 'espinafre']], ['alho', 'cheiro', 'ovo', 'iogurte', 'tomate'],
  [[1, 'xícara de', 0], [0.5, 'xícara de', 1, 'em flocos finos'], [1, '', 2, 'ralada'], [2, 'dentes de', 'alho', 'picados']],
  [['Cozinhe a lentilha em água com sal até ficar macia e escorra bem.', 18], 'Amasse com o garfo e junte {1}, {2} e o alho. Acerte o sal.', 'Molde bolinhas com a mão úmida e arrume na assadeira untada.', ['Asse a 200 graus, virando na metade.', 20]], 'Vai bem com molho de iogurte e limão.');
leve('saladaabacate', 'Salada com abacate', 10, 2, [['atum', 'sardinha', 'frango', 'ovo'], 'abacate', ['tomate', 'pepino']], ['cebola', 'limao', 'alface', 'milho', 'cheiro', 'grao'],
  [[1, 'lata de', 0, 'escorrido'], [1, '', 1, 'em cubos'], [2, '', 2, 'picados'], [1, '', 'limao']],
  [e => e[0] === 'ovo' ? ['Cozinhe os ovos por dez minutos, descasque e corte em quatro.', 10] : /atum|sardinha/.test(e[0]) && 'Escorra {0}.', 'Corte o abacate em cubos e regue logo com limão, pra não escurecer.', 'Junte {2} e tempere com sal e pimenta.', 'Misture {0} por último, com cuidado pra não desmanchar.'], 'Abacate firme, que cede só um pouco no dedo.');
leve('omeleteespinafre', 'Ovos mexidos cremosos', 8, 1, ['ovo', ['ricota', 'queijo', 'requeijao'], ['espinafre', 'tomate', 'cogumelo', 'couve']], ['cebola', 'cheiro', 'paoforma', 'pao'],
  [[3, '', 0], [2, 'colheres (sopa) de', 1], [1, 'xícara de', 2, 'picado']],
  [['Refogue {2} em um fio de óleo até murchar.', 2], ['Junte os ovos batidos com sal e mexa em fogo baixo.', 2], 'Desligue ainda úmido e misture {1}.'], 'Com uma fatia de pão torrado vira café da manhã inteiro.');

lanche('torradaabacate', 'Torrada com abacate e ovo', 8, 1, ['abacate', ['paoforma', 'pao'], 'ovo'], ['tomate', 'limao', 'cheiro', 'ricota'],
  [[3, 'colheres (sopa) de', 0, 'amassado'], [2, 'fatias de', 1], [2, '', 2]],
  [['Toste o pão na frigideira ou na torradeira.', 2], 'Amasse o abacate com limão, sal e pimenta.', ['Faça os ovos como preferir: cozidos, mexidos ou fritos em um fio de óleo.', 4], 'Espalhe o abacate no pão e ponha o ovo por cima.'], 'Guarde o resto do abacate com o caroço e um fio de limão.');
lanche('aveiadormida', 'Aveia dormida com fruta', 5, 1, ['aveia', ['iogurte', 'leite'], ['banana', 'morango', 'maca']], ['amendoim'],
  [[4, 'colheres (sopa) de', 0, 'em flocos'], [1, 'pote de', 1], [1, '', 2, 'picada']],
  ['Num pote com tampa, misture a aveia com {1}.', 'Ponha metade de {2} no meio e o resto por cima.', 'Tampe e deixe na geladeira de um dia pro outro. São no mínimo quatro horas.', 'De manhã é só abrir e comer.'], 'Com leite no lugar do iogurte, use mais uma colher de aveia.');
lanche('vitamina', 'Vitamina de banana com aveia', 5, 1, ['banana', ['leite', 'iogurte'], 'aveia'], ['amendoim', 'morango'],
  [[1, '', 0, 'de preferência congelada'], [1, 'copo de', 1], [2, 'colheres (sopa) de', 2]],
  ['Ponha tudo no liquidificador.', ['Bata até ficar liso.', 1], 'Prove. Banana madura já adoça, não precisa de açúcar.'], 'Quem usa whey põe uma medida aqui, no lugar da aveia.');
lanche('tigelaiogurte', 'Tigela de iogurte com fruta', 5, 1, ['iogurte', ['morango', 'banana', 'maca'], 'aveia'], ['amendoim'],
  [[1, 'pote de', 0], [1, 'xícara de', 1, 'picado'], [2, 'colheres (sopa) de', 2]],
  [['Toste a aveia na frigideira seca, mexendo, até cheirar.', 2], 'Ponha o iogurte na tigela e arrume {1} por cima.', 'Finalize com a aveia, pra ficar crocante.'], 'Iogurte natural sem açúcar tem a mesma proteína e bem menos doce.');
lanche('bolocaneca', 'Bolo de caneca de banana', 6, 1, ['banana', 'ovo', 'aveia'], ['amendoim', 'leite'],
  [[1, '', 0, 'bem madura'], [1, '', 1], [3, 'colheres (sopa) de', 2], [0.5, 'colher (chá) de', 'fermento']],
  ['Amasse a banana direto na caneca.', 'Junte o ovo, a aveia e o fermento e mexa com o garfo até sumir o branco.', ['Leve ao micro-ondas em potência alta.', 2], 'Espere um minuto antes de comer, que o meio queima.'], 'Canela na massa dá gosto de bolo de verdade.');
lanche('mingau', 'Mingau de aveia com fruta', 8, 1, ['aveia', 'leite', ['banana', 'maca', 'morango']], ['amendoim'],
  [[4, 'colheres (sopa) de', 0], [1, 'xícara de', 1], [1, '', 2, 'picada']],
  [['Leve a aveia e o leite ao fogo baixo, mexendo sempre, até engrossar.', 5], 'Junte metade de {2} e amasse na panela.', 'Sirva com o resto da fruta e canela por cima.'], 'Engrossa mais quando esfria. Desligue um pouco antes do ponto.');
lanche('macaassada', 'Maçã assada com aveia', 12, 2, ['maca', 'aveia'], ['amendoim', 'iogurte', 'manteiga'],
  [[2, '', 0, 'sem o miolo'], [4, 'colheres (sopa) de', 1]],
  ['Corte as maçãs ao meio e tire o miolo com uma colher.', 'Misture a aveia com canela e uma colher de água e encha as metades.', ['Leve ao micro-ondas por quatro minutos, ou à frigideira tampada em fogo baixo.', 8]], 'Com uma colher de iogurte gelado por cima parece sobremesa de restaurante.');
lanche('chipsdoce', 'Chips de batata-doce no forno', 30, 2, ['batatadoce'], ['alho', 'iogurte'],
  [[300, 'g de', 0, 'em rodelas finas'], [1, 'colher (sopa) de', 'oleo', 'ou azeite']],
  ['Corte a batata-doce bem fina, com casca e tudo, e seque com um pano.', 'Misture com o óleo e uma pitada de sal.', ['Espalhe na assadeira sem encostar uma na outra e asse a 180 graus, virando na metade.', 24], 'Deixe esfriar na assadeira: é aí que fica crocante.'], 'Rodela grossa cozinha, não fica crocante.');
lanche('graocrocante', 'Grão-de-bico crocante', 30, 3, ['grao'], ['alho'],
  [[1, 'lata de', 0, 'escorrido e bem seco'], [1, 'colher (sopa) de', 'oleo', 'ou azeite']],
  ['Escorra o grão-de-bico e seque muito bem com papel.', 'Tempere com o óleo, sal e páprica, se tiver.', ['Asse a 200 graus, sacudindo a assadeira de vez em quando.', 26]], 'Guarde só depois de frio, senão amolece.');
lanche('pastaricota', 'Pasta de ricota com palitos', 8, 2, ['ricota', ['pepino', 'cenoura', 'tomate']], ['iogurte', 'cheiro', 'limao', 'azeitona', 'paoforma'],
  [[1, 'xícara de', 0, 'amassada'], [1, '', 1, 'em palitos'], [2, 'colheres (sopa) de', 'iogurte'], [1, 'colher (sopa) de', 'limao']],
  ['Amasse a ricota com o iogurte, limão e sal, até virar creme.', 'Junte cheiro-verde picado, se tiver.', e => e[1] === 'tomate' ? 'Sirva com o tomate picado por cima e torrada.' : 'Sirva com {1} em palitos ou torrada.'], 'Dura quatro dias na geladeira, em pote fechado.');
lanche('sorvetebanana', 'Sorvete de banana', 5, 2, ['banana'], ['morango', 'amendoim', 'iogurte'],
  [[3, '', 0, 'em rodelas e congeladas']],
  ['Congele a banana em rodelas por pelo menos quatro horas.', ['Bata no liquidificador ou processador, parando pra raspar os lados.', 3], 'Quando virar creme, está pronto. Sirva na hora.'], 'Um punhado de morango congelado deixa rosa.');
/* ---------- mais leves: a semana inteira sem repetir ---------- */
leve('pfleve', 'PF na medida', 25, 1, [['integral', 'arrozp'], 'feijao', ['frango', 'carne', 'ovo'], ['alface', 'couve', 'repolho', 'tomate']], ['cebola', 'alho', 'limao', 'cenoura', 'beterraba', 'cheiro'],
  [[0.75, 'xícara de', 0], [0.5, 'xícara de', 1], [1, 'filé de', 2], [2, 'xícaras de', 3, 'picado']],
  [e => e[2] === 'ovo' ? ['Frite os ovos em um fio de óleo, com a frigideira tampada.', 4] : ['Grelhe {2} com sal e alho em frigideira bem quente, até dourar dos dois lados.', 9], ['Aqueça o arroz e o feijão, cada um na sua panela.', 4], 'Tempere {3} com limão, azeite e sal.', 'Monte o prato: metade de {3n}, um quarto de {2n} e um quarto de arroz com feijão.'], 'Metade verde, um quarto de carne, um quarto de arroz com feijão. Não precisa pesar nada.');
leve('estroleve', 'Estrogonofe leve de iogurte', 20, 3, [['frango', 'carne'], 'iogurte', ['molho', 'tomate', 'ketchup']], ['cogumelo', 'cebola', 'alho', 'mostarda', 'integral', 'arrozp', 'milho'],
  [[500, 'g de', 0, 'em cubos'], [1, 'pote de', 1], [0.5, 'xícara de', 2], [1, '', 'cebola', 'picada'], [2, 'dentes de', 'alho', 'picados']],
  [['Doure {0} com a cebola e o alho em um fio de óleo.', 8], ['Junte {2} e deixe encorpar.', 5], 'Desligue o fogo e espere parar de ferver.', 'Misture o iogurte aos poucos, com a panela fora do fogo, e acerte o sal.'], 'Iogurte fervendo talha. Por isso ele só entra com o fogo desligado.');
leve('frangoaveia', 'Frango crocante na aveia', 35, 2, ['frango', 'aveia', ['ovo', 'iogurte', 'mostarda']], ['alho', 'limao', 'parmesao', 'alface', 'cheiro'],
  [[300, 'g de', 0, 'em tiras'], [0.75, 'xícara de', 1, 'em flocos'], [1, '', 2], [2, 'dentes de', 'alho', 'amassados']],
  ['Tempere o frango com sal, alho e páprica, se tiver.', e => e[2] === 'ovo' ? 'Passe cada tira no ovo batido e depois na aveia, apertando pra grudar.' : 'Passe cada tira em {2} e depois na aveia, apertando pra grudar.', ['Asse a 200 graus na assadeira untada, virando na metade, até dourar e não ficar rosa por dentro.', 25]], 'Na airfryer são 15 minutos, sem encostar uma tira na outra.');
leve('batatadocerecheada', 'Batata-doce recheada', 45, 2, ['batatadoce', ['frango', 'atum', 'moida'], ['requeijao', 'ricota', 'iogurte']], ['milho', 'cebola', 'alho', 'cheiro', 'tomate', 'queijo'],
  [[2, '', 0, 'médias'], [200, 'g de', 1, 'cozido e desfiado'], [2, 'colheres (sopa) de', 2], [1, '', 'cebola', 'picada']],
  ['Lave as batatas-doces e fure a casca com o garfo.', ['Asse a 200 graus até o garfo entrar fácil. No micro-ondas são oito minutos.', 38], ['Refogue a cebola em um fio de óleo, junte {1} e tempere.', 6], 'Abra as batatas no meio, solte o miolo com o garfo, recheie e termine com {2}.'], 'Asse quatro de uma vez. Frias, duram três dias na geladeira.');
leve('kafta', 'Kafta de forno', 25, 3, ['moida', 'cebola', ['cheiro', 'alho']], ['tomate', 'limao', 'iogurte', 'pepino', 'integral', 'wrap'],
  [[500, 'g de', 0], [1, '', 1, 'ralada e espremida'], [1, 'punhado de', 2, 'picado']],
  ['Misture a carne com a cebola, {2}, sal, pimenta e uma pitada de cominho.', 'Amasse bem com a mão, até ficar liso, e molde em volta de palitos.', ['Asse a 220 graus, virando uma vez, até dourar e não ficar rosa por dentro.', 16]], 'Palito de madeira fica meia hora na água antes, pra não queimar.');
leve('carnebrocolis', 'Carne com brócolis no shoyu', 20, 2, ['carne', 'brocolis', 'shoyu'], ['alho', 'cebola', 'cenoura', 'pimentao', 'integral', 'arrozp', 'amendoim'],
  [[300, 'g de', 0, 'em tirinhas'], [3, 'xícaras de', 1, 'em buquês'], [3, 'colheres (sopa) de', 2], [3, 'dentes de', 'alho', 'picados']],
  ['Tempere a carne com uma colher de shoyu.', ['Frite em fogo bem alto com um fio de óleo, em duas levas, e reserve.', 6], ['Na mesma frigideira, salteie os brócolis com o alho e duas colheres de água, tampado.', 4], ['Volte a carne, junte o resto do shoyu e mexa até brilhar.', 2]], 'Corte a carne atravessando a fibra. Até patinho fica macio.');
leve('tigelamexicana', 'Tigela mexicana', 20, 2, [['integral', 'arrozp'], 'feijao', ['moida', 'frango', 'carne'], ['tomate', 'milho']], ['abacate', 'cebola', 'alho', 'alface', 'limao', 'queijo', 'pimentao'],
  [[1.5, 'xícaras de', 0], [1, 'xícara de', 1, 'escorrido'], [250, 'g de', 2], [1, 'xícara de', 3, 'picado'], [2, 'dentes de', 'alho', 'picados']],
  [['Doure {2} com o alho em um fio de óleo. Tempere com cominho e páprica, se tiver.', 8], ['Junte o feijão e amasse um pouco na panela, até encorpar.', 4], ['Aqueça o arroz com um pingo de água.', 2], 'Monte na tigela em partes: arroz, {2} com feijão e {3}. Termine com limão.'], 'Abacate amassado com limão e sal faz as vezes do queijo.');
leve('frangocurry', 'Frango ao curry', 25, 3, ['frango', ['iogurte', 'lcoco'], ['maca', 'cenoura', 'batata']], ['cebola', 'alho', 'integral', 'arrozp', 'cheiro', 'manga'],
  [[500, 'g de', 0, 'em cubos'], [1, 'pote de', 1], [1, '', 2, 'em cubinhos'], [1, '', 'cebola', 'picada']],
  [['Doure o frango com a cebola em um fio de óleo.', 8], ['Junte uma colher de sopa de curry e mexa até cheirar.', 1], ['Entre com {2} e meio copo de água, tampe e deixe cozinhar.', 9], 'Desligue e misture {1} fora do fogo. Acerte o sal.'], 'Sem curry, use açafrão-da-terra com uma pitada de cominho e pimenta.');
leve('peixecrosta', 'Peixe com crosta crocante', 25, 2, ['peixe', ['aveia', 'parmesao', 'farofa'], 'limao'], ['alho', 'cheiro', 'manteiga', 'tomate', 'brocolis'],
  [[4, 'filés de', 0], [0.5, 'xícara de', 1, 'em flocos'], [1, '', 2], [2, 'dentes de', 'alho', 'picados']],
  ['Seque o peixe com papel e tempere com sal e metade do limão.', 'Misture {1} com o alho, um fio de azeite e raspas da casca do limão.', 'Arrume o peixe na assadeira untada e cubra com a farofinha, apertando com a mão.', ['Asse a 200 graus até a crosta dourar e o peixe soltar em lascas.', 15]], 'Filé fino, como tilápia, fica pronto em 12 minutos. Passou disso, resseca.');
leve('assadeira', 'Frango e legumes na assadeira', 45, 3, ['frango', ['batatadoce', 'batata', 'abobora'], ['brocolis', 'abobrinha', 'vagem', 'cenoura']], ['alho', 'limao', 'cebola', 'tomate', 'pimentao', 'cheiro'],
  [[600, 'g de', 0, 'em pedaços'], [400, 'g de', 1, 'em cubos'], [3, 'xícaras de', 2, 'em pedaços'], [3, 'dentes de', 'alho', 'amassados'], [1, '', 'limao']],
  ['Numa tigela, tempere {0} e {1} com o alho, limão, sal e um fio de azeite.', ['Espalhe {0} e {1} na assadeira, sem amontoar, e asse a 220 graus.', 25], ['Junte {2} com mais um fio de azeite, misture e volte ao forno até dourar.', 14]], 'Assadeira lotada cozinha no vapor. Se precisar, divida em duas.');
leve('panquecaaveia', 'Panqueca de aveia recheada', 25, 2, ['aveia', 'ovo', 'leite', ['frango', 'moida', 'atum'], ['molho', 'tomate']], ['cebola', 'alho', 'ricota', 'queijo', 'espinafre', 'cheiro'],
  [[0.75, 'xícara de', 0, 'em flocos finos'], [2, '', 1], [0.5, 'xícara de', 2], [200, 'g de', 3, 'cozido e desfiado'], [1, 'xícara de', 4]],
  ['Bata no liquidificador a aveia, os ovos, o leite e uma pitada de sal.', ['Despeje meia concha por vez na frigideira untada e vire quando soltar.', 8], ['Em outra panela, aqueça {4}, junte {3} e tempere.', 6], 'Recheie, enrole e cubra com o molho que sobrou.'], 'A massa engrossa parada. Se passar do ponto, ponha um gole de leite.');
leve('pizzafrango', 'Pizza com massa de frango', 35, 2, ['frango', 'ovo', ['molho', 'tomate'], ['queijo', 'ricota']], ['cebola', 'azeitona', 'cogumelo', 'espinafre', 'pimentao', 'presunto'],
  [[400, 'g de', 0, 'moído ou bem picado'], [1, '', 1], [4, 'colheres (sopa) de', 2], [80, 'g de', 3]],
  ['Bata o frango cru no liquidificador, em pulsos, e misture com o ovo e sal.', 'Abra na assadeira untada, com a mão molhada, num disco de um dedo de altura.', ['Asse a 200 graus até firmar e dourar em volta.', 18], ['Espalhe {2}, cubra com {3} e volte ao forno até derreter.', 7]], 'Escorra a água que soltar na primeira assada. A borda fica crocante.');
leve('burgerfrango', 'Hambúrguer de frango com aveia', 20, 3, ['frango', 'aveia', ['cebola', 'cenoura', 'espinafre']], ['alface', 'tomate', 'queijo', 'ovo', 'mostarda', 'iogurte', 'pao'],
  [[500, 'g de', 0, 'moído ou bem picado'], [3, 'colheres (sopa) de', 1, 'em flocos finos'], [0.5, '', 2, 'ralada']],
  ['Misture o frango com a aveia, {2} e sal, até dar liga.', 'Molde três discos com a mão úmida, da grossura de um dedo.', ['Grelhe em fogo médio com um fio de óleo, cinco minutos de cada lado, até não ficar rosa no meio.', 10], 'Sirva com salada, no prato ou no pão.'], 'Congele crus, separados com plástico. Vão direto pra frigideira.');
leve('almondegaforno', 'Almôndega leve de forno', 35, 3, [['frango', 'moida'], ['aveia', 'farofa'], ['molho', 'tomate']], ['cebola', 'alho', 'ovo', 'cheiro', 'parmesao', 'espinafre'],
  [[400, 'g de', 0, 'moído ou bem picado'], [0.5, 'xícara de', 1, 'em flocos finos'], [1, 'xícara de', 2], [1, '', 'cebola', 'ralada']],
  ['Misture {0} com {1}, a cebola e sal, até dar liga.', 'Molde bolinhas com a mão úmida e arrume na assadeira untada.', ['Asse a 200 graus até dourar e não ficar rosa no meio.', 18], ['Aqueça {2} na panela, junte as almôndegas e deixe pegar gosto.', 8]], 'Congele já assadas. Elas voltam direto no molho quente.');
leve('macricota', 'Macarrão cremoso de ricota', 20, 2, ['macarrao', 'ricota', ['espinafre', 'brocolis', 'tomate']], ['frango', 'alho', 'limao', 'cogumelo', 'atum', 'parmesao'],
  [[160, 'g de', 0], [150, 'g de', 1], [2, 'xícaras de', 2, 'picado'], [2, 'dentes de', 'alho', 'picados']],
  [['Cozinhe o macarrão em água com sal e guarde uma xícara da água.', 9], ['Refogue o alho em um fio de óleo e murche {2}.', 3], 'Num pote, amasse a ricota com meia xícara dessa água, até virar creme.', ['Junte o macarrão e o creme na frigideira e mexa em fogo baixo até grudar na massa.', 2]], 'A água do macarrão tem amido. É ela que deixa o molho liso, sem creme de leite.');
leve('risotocouveflor', 'Risoto de couve-flor', 20, 2, ['couveflor', ['frango', 'camarao', 'cogumelo'], ['requeijao', 'parmesao', 'ricota']], ['cebola', 'alho', 'limao', 'ervilha', 'cheiro', 'espinafre'],
  [[5, 'xícaras de', 0, 'ralada'], [300, 'g de', 1, 'em cubinhos'], [3, 'colheres (sopa) de', 2], [1, '', 'cebola', 'picada']],
  ['Rale a couve-flor ou bata em pulsos, até ficar do tamanho de arroz.', ['Doure {1} com a cebola em um fio de óleo.', 7], ['Junte a couve-flor e meia xícara de água e mexa até secar.', 6], 'Tire do fogo, misture {2} e acerte o sal.'], 'Seis minutos bastam. Couve-flor cozida demais vira purê.');
leve('cremecouveflor', 'Creme de couve-flor com frango', 25, 3, ['couveflor', 'frango', ['leite', 'requeijao', 'iogurte']], ['cebola', 'alho', 'cheiro', 'parmesao', 'milho'],
  [[6, 'xícaras de', 0, 'em pedaços'], [300, 'g de', 1, 'cozido e desfiado'], [1, 'copo de', 2], [1, '', 'cebola', 'picada']],
  [['Cozinhe a couve-flor em água com sal até desmanchar.', 12], 'Escorra, guarde um copo da água e bata a couve-flor com {2} no liquidificador, até ficar lisa.', ['Refogue a cebola em um fio de óleo, junte o frango e tempere.', 6], ['Despeje o creme na panela e aqueça sem ferver. Engrossou, solte com a água guardada.', 3]], 'Fica com textura de creme de queijo, sem levar creme de leite.');
leve('sopalentilha', 'Sopa de lentilha com legumes', 35, 4, ['lentilha', ['cenoura', 'abobora', 'batata'], ['couve', 'espinafre', 'repolho']], ['cebola', 'alho', 'tomate', 'cheiro', 'batatadoce'],
  [[1, 'xícara de', 0], [2, 'xícaras de', 1, 'em cubos'], [2, 'xícaras de', 2, 'em tirinhas'], [1, '', 'cebola', 'picada'], [1.2, 'litro de', 'agua']],
  [['Refogue a cebola e o alho em um fio de óleo.', 3], ['Junte a lentilha, {1} e a água e cozinhe em fogo médio até amaciar.', 25], ['Acerte o sal, junte {2} e desligue quando murchar.', 3]], 'Lentilha não precisa ficar de molho. É só lavar.');
leve('sopacarne', 'Sopa de carne com legumes', 50, 4, ['carne', ['batata', 'mandioca', 'abobora', 'chuchu'], ['cenoura', 'repolho', 'couve']], ['cebola', 'alho', 'tomate', 'cheiro', 'milho', 'vagem'],
  [[400, 'g de', 0, 'em cubinhos'], [2, 'xícaras de', 1, 'em cubos'], [2, 'xícaras de', 2, 'em pedacinhos'], [1, '', 'cebola', 'picada'], [1.5, 'litro de', 'agua']],
  [['Doure a carne com a cebola em um fio de óleo.', 8], ['Cubra com a água, tempere e cozinhe na pressão. Sem pressão, conte 50 minutos.', 20], 'Espere a pressão sair inteira antes de abrir.', ['Junte {1} e {2} e cozinhe destampado até amaciar.', 14]], 'Congela por três meses. Se for congelar, deixe a batata de fora, que ela esfarela.');
leve('camaraolegumes', 'Camarão com legumes no alho', 15, 2, ['camarao', ['abobrinha', 'brocolis', 'vagem'], 'alho'], ['limao', 'tomate', 'cenoura', 'pimentao', 'cheiro', 'integral', 'arrozp'],
  [[300, 'g de', 0, 'limpo'], [3, 'xícaras de', 1, 'em pedaços'], [4, 'dentes de', 2, 'picados'], [1, '', 'limao']],
  ['Seque o camarão com papel e tempere com sal e pimenta.', ['Salteie {1} em fogo alto com um fio de óleo, até ficar no ponto e ainda firme.', 5], ['Afaste pro canto e junte o alho e o camarão.', 3], 'Assim que o camarão ficar rosado, desligue e esprema o limão.'], 'Camarão curvado em C está no ponto. Fechado em O, passou.');
leve('saladamanga', 'Salada de frango com fruta', 15, 2, ['frango', ['manga', 'maca', 'morango'], ['alface', 'repolho', 'espinafre']], ['iogurte', 'limao', 'cebola', 'tomate', 'pepino', 'amendoim', 'mostarda'],
  [[250, 'g de', 0, 'em filés'], [1, '', 1, 'em cubos'], [4, 'xícaras de', 2, 'rasgada'], [3, 'colheres (sopa) de', 'iogurte'], [1, '', 'limao']],
  ['Tempere o frango com sal, pimenta e metade do limão.', ['Grelhe em frigideira bem quente, até dourar dos dois lados e não ficar rosa por dentro.', 9], 'Arrume {2} na tigela com {1} por cima.', 'Fatie o frango, junte e regue com iogurte batido com limão e sal.'], 'O doce da fruta com o frango salgado dispensa molho pronto.');
leve('saladabeterraba', 'Salada de beterraba com ovo', 25, 2, ['beterraba', 'ovo', ['alface', 'couve', 'espinafre']], ['ricota', 'queijo', 'cebola', 'limao', 'cenoura', 'atum', 'iogurte'],
  [[2, '', 0, 'médias'], [4, '', 1], [3, 'xícaras de', 2, 'rasgada'], [1, '', 'limao']],
  [['Cozinhe a beterraba em cubos, em água com sal, até o garfo entrar.', 18], ['Cozinhe os ovos por dez minutos, descasque e corte em quatro.', 10], 'Arrume {2} na tigela com a beterraba já fria e os ovos.', 'Tempere com limão, azeite e sal.'], 'Com pressa, use a beterraba crua e ralada. Fica pronta em dez minutos.');
leve('tabule', 'Tabule de couve-flor', 15, 3, ['couveflor', 'tomate', ['pepino', 'cebola']], ['cheiro', 'limao', 'grao', 'atum', 'azeitona', 'alface'],
  [[4, 'xícaras de', 0, 'ralada'], [3, '', 1, 'picados'], [1, '', 2, 'picado'], [1, 'punhado de', 'cheiro', 'picado'], [2, '', 'limao']],
  ['Rale a couve-flor crua até parecer trigo de quibe.', ['Leve à frigideira seca e mexa, só pra tirar o cru.', 5], 'Espere amornar, ponha tudo na tigela e junte o tomate, {2} e bastante cheiro-verde ou hortelã.', 'Tempere com limão, azeite e sal e deixe dez minutos na geladeira.'], 'Com uma lata de atum ou de grão-de-bico vira refeição.');
leve('tacoalface', 'Taco na folha de alface', 15, 2, ['alface', ['moida', 'frango', 'atum'], ['tomate', 'milho', 'feijao']], ['cebola', 'alho', 'queijo', 'abacate', 'iogurte', 'limao', 'pimentao'],
  [[8, 'folhas de', 0, 'inteiras'], [300, 'g de', 1], [1, 'xícara de', 2, 'picado'], [1, '', 'cebola', 'picada']],
  ['Lave as folhas de alface e seque bem. Elas são a casquinha.', ['Refogue {1} com a cebola em um fio de óleo até dourar. Páprica e cominho vão bem.', 8], ['Junte {2} e mexa só até esquentar.', 2], 'Ponha duas colheres do recheio em cada folha e finalize com limão.'], 'Use as folhas do meio do pé, que são curvas e seguram o recheio.');
leve('ovosfeijao', 'Ovos no feijão temperado', 15, 2, ['feijao', 'ovo', ['tomate', 'molho']], ['cebola', 'alho', 'pimentao', 'queijo', 'couve', 'pao', 'cheiro', 'milho'],
  [[2, 'xícaras de', 0, 'com um pouco do caldo'], [4, '', 1], [1, 'xícara de', 2, 'picado'], [1, '', 'cebola', 'picada']],
  [['Refogue a cebola em um fio de óleo.', 3], ['Junte {2} e o feijão e deixe encorpar.', 5], ['Abra quatro buracos, quebre os ovos dentro, tampe e cozinhe em fogo baixo.', 5]], 'Cominho e pimenta deixam com cara de café da manhã mexicano.');
leve('vagemcarne', 'Vagem refogada com carne', 20, 3, ['vagem', ['moida', 'carne', 'ovo'], ['tomate', 'molho']], ['cebola', 'alho', 'cenoura', 'batata', 'integral', 'arrozp', 'cheiro'],
  [[4, 'xícaras de', 0, 'em pedaços'], [300, 'g de', 1], [2, '', 2, 'picados'], [1, '', 'cebola', 'picada']],
  [e => e[1] === 'ovo' ? ['Refogue a cebola em um fio de óleo.', 3] : ['Doure {1} com a cebola em um fio de óleo.', 7], ['Junte a vagem, {2} e meia xícara de água e tampe.', 9], e => e[1] === 'ovo' ? ['Abra um espaço, quebre os ovos e mexa até firmar.', 2] : ['Destampe, deixe secar e acerte o sal.', 2]], 'Tire as pontas e o fio da vagem antes de cortar.');
leve('hamburguergrao', 'Hambúrguer de grãos', 30, 4, [['grao', 'lentilha', 'feijao'], ['aveia', 'farofa'], ['cenoura', 'cebola']], ['alho', 'cheiro', 'ovo', 'alface', 'tomate', 'iogurte', 'limao'],
  [[1, 'lata de', 0, 'escorrido'], [0.5, 'xícara de', 1, 'em flocos finos'], [1, '', 2, 'ralada'], [2, 'dentes de', 'alho', 'picados']],
  ['Seque bem {0} e amasse com o garfo, deixando uns pedacinhos.', 'Misture {1}, {2}, o alho e sal. Se ficar mole, ponha mais uma colher de {1n}.', 'Molde quatro discos e deixe dez minutos na geladeira pra firmar.', ['Doure na frigideira com um fio de óleo. Só vire quando soltar sozinho.', 10]], 'Sem carne, com a proteína e a fibra do grão.');
leve('quibeaveia', 'Quibe de forno com aveia', 45, 4, ['moida', 'aveia', 'cebola'], ['cheiro', 'alho', 'ricota', 'queijo', 'limao', 'tomate', 'iogurte'],
  [[500, 'g de', 0], [1, 'xícara de', 1, 'em flocos grossos'], [1, '', 2, 'ralada'], [1, 'punhado de', 'cheiro', 'ou hortelã']],
  ['Numa tigela, molhe a aveia com quatro colheres de água e espere cinco minutos.', 'Misture a carne, a cebola, cheiro-verde, sal e pimenta e amasse bem.', 'Espalhe na assadeira untada, em camada de dois dedos, e risque losangos com a faca.', ['Regue com azeite e asse no forno a 200 graus até dourar.', 30]], 'Ricota temperada entre duas camadas de carne deixa mais úmido.');
leve('rocambole', 'Rocambole de carne', 50, 5, ['moida', ['espinafre', 'couve', 'cenoura'], ['queijo', 'ricota', 'presunto']], ['aveia', 'ovo', 'cebola', 'alho', 'molho', 'tomate'],
  [[600, 'g de', 0], [2, 'xícaras de', 1, 'picado'], [100, 'g de', 2], [0.5, 'xícara de', 'aveia'], [1, '', 'ovo']],
  ['Misture a carne com o ovo, a aveia e sal, até dar liga.', 'Abra sobre papel-manteiga, num retângulo de um dedo de altura.', 'Cubra com {1} e {2} e feche como um rolo, com a ajuda do papel.', ['Asse a 200 graus, com a emenda pra baixo, até dourar.', 38], 'Espere dez minutos e fatie. Quente demais, ele desmancha.'], 'Fatias frias rendem sanduíche no dia seguinte.');
leve('charutinho', 'Charutinho de repolho', 50, 4, ['repolho', 'moida', ['arroz', 'arrozp'], ['molho', 'tomate']], ['cebola', 'alho', 'cheiro', 'limao'],
  [[12, 'folhas de', 0, 'inteiras'], [400, 'g de', 1], [0.5, 'xícara de', 2], [1, 'sachê de', 3], [1, '', 'cebola', 'picada']],
  [['Ferva as folhas de repolho em água com sal até ficarem moles.', 5], 'Misture a carne crua com {2}, a cebola e sal.', 'Escorra o repolho, ponha uma colher do recheio em cada folha, dobre as pontas e enrole.', ['Arrume na panela com a emenda pra baixo, junte {3} e um copo de água e cozinhe tampado em fogo baixo.', 32]], 'Tire o talo grosso da folha com a faca deitada. Assim ela enrola sem quebrar.');
leve('escabeche', 'Escabeche de sardinha', 20, 3, ['sardinha', 'cebola', ['pimentao', 'tomate', 'cenoura']], ['alho', 'limao', 'azeitona', 'cheiro', 'pao', 'batata'],
  [[2, 'latas de', 0, 'escorrida'], [2, '', 1, 'em rodelas'], [1, '', 2, 'em tiras'], [2, 'dentes de', 'alho', 'fatiados']],
  [['Refogue a cebola e {2} em um fio de óleo até murchar.', 7], ['Junte quatro colheres de vinagre ou de limão e deixe ferver.', 2], ['Acomode a sardinha, cubra com os legumes e aqueça sem mexer.', 3]], 'Fica melhor no dia seguinte, gelado, no pão ou na salada.');
leve('porcomaca', 'Bisteca com maçã e mostarda', 20, 2, ['porco', 'maca', 'mostarda'], ['cebola', 'alho', 'batatadoce', 'repolho', 'limao'],
  [[2, '', 0], [1, '', 1, 'em fatias'], [1, 'colher (sopa) de', 2], [1, '', 'cebola', 'em rodelas']],
  ['Tempere a bisteca com sal e pimenta.', ['Doure em fogo alto com um fio de óleo, quatro minutos de cada lado, e reserve.', 8], ['Na mesma frigideira, murche a cebola e a maçã.', 4], ['Junte a mostarda e três colheres de água, volte a carne e deixe o molho engrossar.', 3]], 'Vá na bisteca com pouca gordura e corte a capa depois de pronta.');
leve('tortaaveia', 'Torta leve de legumes', 45, 4, ['ovo', 'aveia', ['iogurte', 'leite'], ['brocolis', 'espinafre', 'abobrinha', 'cenoura'], ['queijo', 'ricota', 'frango']], ['cebola', 'tomate', 'milho', 'ervilha', 'cheiro', 'azeitona'],
  [[3, '', 0], [1, 'xícara de', 1, 'em flocos finos'], [1, 'pote de', 2], [2, 'xícaras de', 3, 'picado'], [100, 'g de', 4, 'em cubos'], [1, 'colher (sopa) de', 'fermento']],
  ['Bata no liquidificador os ovos, a aveia, {2} e sal. Junte o fermento no fim.', 'Numa tigela, misture tudo com {3} e {4}.', ['Despeje na forma untada e asse a 180 graus até o palito sair seco.', 34]], 'Boa quente e boa fria. Leva bem na marmita.');
leve('cuscuzricota', 'Cuscuz com ricota e tomate', 15, 2, ['flocao', ['ricota', 'queijo', 'ovo'], ['tomate', 'cenoura', 'espinafre']], ['cheiro', 'cebola', 'milho', 'frango', 'leite'],
  [[1, 'xícara de', 0], [0.5, 'xícara de', 'agua'], [100, 'g de', 1, 'esfarelada'], [1, '', 2, 'picado']],
  ['Numa tigela, molhe o flocão com a água e sal e espere cinco minutos.', ['Cozinhe na cuscuzeira em fogo baixo. Sem ela, use uma peneira sobre a panela, tampada.', 10], e => e[1] === 'ovo' ? 'Solte com o garfo, misture {2} e ponha o ovo por cima.' : 'Solte com o garfo e misture {1} e {2}.'], 'Um fio de azeite no final não deixa ressecar.');

lanche('omeletecaneca', 'Omelete de caneca', 5, 1, ['ovo', ['queijo', 'ricota', 'requeijao'], ['tomate', 'espinafre', 'milho', 'peru', 'presunto']], ['cheiro', 'cebola'],
  [[2, '', 0], [2, 'colheres (sopa) de', 1], [2, 'colheres (sopa) de', 2, 'picado']],
  ['Bata os ovos com sal direto numa caneca alta.', 'Misture {1} e {2}.', ['Leve ao micro-ondas por um minuto, mexa e ponha mais trinta segundos.', 2], 'Espere um minuto antes de comer, que sai bem quente.'], 'Encha só até a metade: o ovo cresce e transborda.');
lanche('paocaneca', 'Pão de caneca com aveia', 8, 1, ['ovo', 'aveia', ['iogurte', 'requeijao', 'leite']], ['queijo', 'chia', 'manteiga', 'peru'],
  [[1, '', 0], [3, 'colheres (sopa) de', 1, 'em flocos finos'], [1, 'colher (sopa) de', 2], [0.5, 'colher (chá) de', 'fermento']],
  ['Misture o ovo, a aveia, {2}, o fermento e sal numa caneca untada.', ['Leve ao micro-ondas em potência alta.', 2], ['Desenforme, corte ao meio e toste na frigideira.', 3]], 'Sem tostar ele é bolinho. Tostado, vira pão.');
lanche('sandperu', 'Sanduíche de peito de peru', 8, 1, [['paoforma', 'pao', 'wrap'], ['peru', 'presunto', 'frango'], ['ricota', 'iogurte', 'requeijao', 'queijo'], ['alface', 'tomate', 'cenoura', 'pepino']], ['mostarda', 'azeitona', 'cebola'],
  [[2, 'fatias de', 0], [3, 'fatias de', 1], [2, 'colheres (sopa) de', 2], [1, 'punhado de', 3]],
  [['Toste o pão na frigideira seca.', 3], 'Tempere {2} com sal, limão e orégano e espalhe nas fatias.', 'Monte com {1} e {3} e corte ao meio.'], 'Dá pra montar de noite e levar de manhã. O tomate vai separado.');
lanche('tapiocabanana', 'Tapioca de banana com amendoim', 8, 1, ['tapioca', 'banana', ['amendoim', 'ricota', 'queijo']], ['chia', 'cacau', 'iogurte'],
  [[3, 'colheres (sopa) de', 0], [1, '', 1, 'em rodelas'], [1, 'colher (sopa) de', 2]],
  [['Espalhe a goma na frigideira seca, em fogo médio, até virar um disco firme.', 2], 'Cubra metade com {2} e a banana. Canela vai bem.', ['Dobre e aqueça os dois lados.', 2]], 'Boa uma hora antes do treino: dá energia e não pesa.');
lanche('panquecacacau', 'Panqueca de cacau', 10, 1, ['cacau', 'ovo', ['banana', 'aveia']], ['amendoim', 'morango', 'whey', 'iogurte', 'leite'],
  [[1, 'colher (sopa) de', 0], [2, '', 1], [1, '', 2, 'bem madura']],
  [e => e[2] === 'aveia' ? 'Misture a aveia com quatro colheres de leite ou de água.' : 'Amasse a banana com o garfo até virar creme.', 'Junte na tigela os ovos, o cacau e uma pitada de sal e bata bem.', ['Faça panquecas pequenas na frigideira untada, em fogo baixo, e vire quando soltar.', 6]], 'Fogo alto queima o cacau e amarga.');
lanche('vitaminamamao', 'Vitamina de mamão com aveia', 5, 1, ['mamao', ['leite', 'iogurte'], ['aveia', 'chia']], ['banana', 'morango', 'whey', 'limao'],
  [[1, 'xícara de', 0, 'em cubos'], [1, 'copo de', 1], [2, 'colheres (sopa) de', 2]],
  ['Ponha tudo no liquidificador, sem as sementes do mamão.', ['Bata até ficar liso.', 1], 'Tome logo. O mamão amarga se ficar parado no leite.'], 'Mamão maduro em cubos no congelador deixa a vitamina gelada sem gelo.');
lanche('vitaminaabacate', 'Vitamina de abacate', 5, 2, ['abacate', 'leite'], ['limao', 'banana', 'cacau', 'whey', 'iogurte'],
  [[0.5, '', 0, 'maduro'], [2, 'copo de', 1, 'gelado']],
  ['Ponha a polpa do abacate e o leite no liquidificador.', ['Bata até ficar cremoso.', 1], 'Prove antes de adoçar. Uma banana madura resolve.'], 'O abacate tem gordura boa, mas pesa nas calorias. Meio rende dois copos.');
lanche('sucoverde', 'Suco verde', 5, 1, ['couve', ['maca', 'manga', 'banana'], 'limao'], ['pepino', 'chia', 'cheiro'],
  [[2, 'folhas de', 0, 'sem o talo'], [1, '', 1], [0.5, '', 2], [1, 'copo de', 'agua', 'gelada']],
  ['Ponha no liquidificador a couve, {1} em pedaços, o caldo do limão e a água.', ['Bata até sumirem os pedacinhos.', 2], 'Tome sem coar. A fibra é a melhor parte.'], 'É bom, mas não faz milagre nem troca refeição.');
lanche('pudimchia', 'Pudim de chia com fruta', 10, 1, ['chia', ['leite', 'iogurte'], ['manga', 'morango', 'banana', 'mamao']], ['cacau', 'amendoim', 'aveia'],
  [[2, 'colheres (sopa) de', 0], [1, 'copo de', 1], [0.5, 'xícara de', 2, 'em cubinhos']],
  ['Num pote, misture a chia com {1} e mexa bem.', 'Espere dez minutos e mexa de novo na tigela, pra não empelotar.', 'Tampe e deixe na geladeira por duas horas, ou de um dia pro outro.', 'Cubra com {2} na hora de comer.'], 'Uma colher de cacau na mistura vira pudim de chocolate.');
lanche('saladafrutas', 'Salada de frutas com iogurte', 10, 2, [['mamao', 'manga', 'morango'], ['banana', 'maca'], ['iogurte', 'limao']], ['aveia', 'chia', 'amendoim'],
  [[2, 'xícaras de', 0, 'em cubos'], [1, '', 1, 'em cubos'], [1, 'pote de', 2]],
  ['Corte {0} e {1} do mesmo tamanho.', 'Misture na tigela {0} e {1}, com umas gotas de limão pra não escurecer.', 'Sirva com {2} por cima.'], 'Aveia ou chia só na hora, senão amolece.');
lanche('bananaassada', 'Banana assada com canela', 15, 1, ['banana', ['aveia', 'amendoim', 'queijo']], ['iogurte', 'cacau', 'chia'],
  [[2, '', 0, 'maduras'], [1, 'colher (sopa) de', 1]],
  ['Corte a banana ao meio, no comprido, e arrume na assadeira.', 'Polvilhe canela e espalhe {1} por cima.', ['Asse a 200 graus até ficar macia e dourada.', 11]], 'Na airfryer são sete minutos.');
lanche('cookiebanana', 'Cookie de banana com aveia', 20, 4, ['banana', 'aveia'], ['amendoim', 'cacau', 'maca', 'chia'],
  [[2, '', 0, 'bem maduras'], [1.5, 'xícaras de', 1, 'em flocos']],
  ['Amasse a banana e misture com a aveia até dar pra modelar. Canela vai bem.', 'Faça oito bolinhas e achate com a mão na assadeira untada.', ['Asse a 180 graus até dourar embaixo.', 14]], 'Dura uma semana na geladeira, em pote fechado.');
lanche('barrinha', 'Barrinha de aveia com amendoim', 30, 8, ['aveia', 'banana', 'amendoim'], ['cacau', 'chia', 'maca', 'whey'],
  [[2, 'xícaras de', 0, 'em flocos'], [2, '', 1, 'bem maduras'], [4, 'colheres (sopa) de', 2]],
  ['Amasse a banana e misture com a aveia, a pasta de amendoim e uma pitada de sal.', 'Aperte bem numa forma pequena untada, com o fundo de um copo.', ['Asse a 180 graus até firmar.', 22], 'Corte em barrinhas só depois de frio.'], 'Embrulhe uma a uma e congele. Descongela na mochila.');
lanche('docinho', 'Docinho de cacau com amendoim', 15, 5, ['amendoim', 'cacau', 'aveia', 'banana'], ['chia', 'whey', 'leite'],
  [[4, 'colheres (sopa) de', 0], [2, 'colheres (sopa) de', 1], [8, 'colheres (sopa) de', 2, 'em flocos finos'], [1, '', 3, 'bem madura']],
  ['Amasse a banana com a pasta de amendoim até virar creme.', 'Misture o cacau e a aveia, até desgrudar da mão.', 'Faça dez bolinhas e passe em mais cacau.', 'Leve à geladeira por meia hora pra firmar.'], 'Dois por porção. Mata a vontade de brigadeiro.');
lanche('mousseabacate', 'Mousse de abacate com cacau', 10, 3, ['abacate', 'cacau', ['banana', 'iogurte']], ['amendoim', 'morango', 'leite', 'whey'],
  [[1, '', 0, 'maduro'], [3, 'colheres (sopa) de', 1], [2, '', 2, 'bem maduras']],
  ['Ponha tudo no liquidificador.', ['Bata até ficar liso, raspando os lados. No garfo também dá.', 2], 'Prove. Se quiser mais doce, junte outra banana.', 'Deixe vinte minutos na geladeira antes de servir.'], 'Ninguém adivinha que é abacate.');
lanche('picoleiogurte', 'Picolé de iogurte com fruta', 10, 4, ['iogurte', ['morango', 'manga', 'banana', 'mamao']], ['limao', 'amendoim', 'cacau', 'chia'],
  [[2, 'pote de', 0], [2, 'xícaras de', 1, 'picado']],
  ['Bata no liquidificador metade de {1} com o iogurte.', 'Ponha o resto da fruta nas forminhas e cubra com o creme.', 'Espete o palito e deixe quatro horas no congelador.', 'Pra soltar, passe a forminha dez segundos na água morna.'], 'Sem forminha, use copinho de café.');
lanche('ovomarinado', 'Ovo marinado no shoyu', 15, 3, ['ovo', 'shoyu'], ['alho', 'cebola', 'arrozp', 'lamen', 'limao'],
  [[6, '', 0], [6, 'colheres (sopa) de', 1], [1, 'xícara de', 'agua'], [2, 'dentes de', 'alho', 'amassados']],
  [['Cozinhe os ovos por oito minutos, contados depois de ferver.', 8], 'Passe os ovos pra uma tigela de água gelada e descasque com cuidado.', 'Num pote, misture o shoyu, a água e o alho e mergulhe os ovos.', 'Deixe na geladeira de um dia pro outro. Dura três dias.'], 'Dois ovos desses seguram a tarde inteira.');
lanche('pastaovo', 'Pasta de ovo', 15, 2, ['ovo', ['iogurte', 'ricota', 'requeijao']], ['mostarda', 'cheiro', 'cebola', 'paoforma', 'alface', 'limao'],
  [[4, '', 0], [2, 'colheres (sopa) de', 1], [1, 'colher (chá) de', 'mostarda']],
  [['Cozinhe os ovos por dez minutos, contados depois de ferver.', 10], 'Descasque na água fria e amasse com o garfo.', 'Misture tudo com {1}, mostarda e sal.', 'Sirva no pão, na torrada ou na folha de alface.'], 'Dura dois dias na geladeira, em pote fechado.');
lanche('pastaatum', 'Pasta de atum leve', 10, 2, ['atum', ['ricota', 'iogurte', 'requeijao'], ['cenoura', 'cebola', 'milho', 'pepino']], ['limao', 'cheiro', 'paoforma', 'azeitona', 'mostarda'],
  [[1, 'lata de', 0, 'escorrido'], [3, 'colheres (sopa) de', 1], [0.5, '', 2, 'ralada']],
  ['Escorra bem o atum e amasse com o garfo.', 'Misture {1}, {2}, limão e sal.', 'Sirva com torrada, no pão ou com palitos de cenoura.'], 'Iogurte ou ricota no lugar da maionese corta mais da metade da gordura.');
for (const x of R) if (/^(panquecabanana|crepioca|saladagrao|peixelimao|frangolimao|frangolegumes|espetinho|chuchucarne|frangoquiabo|bolodecarne|salpicao|abobrinharecheada|canja|omelete)$/.test(x.id)) x.fit = true;

export const RECEITAS = R;
export const BASICO = { agua: 'água', oleo: 'óleo', sal: 'sal', fermento: 'fermento em pó' };
