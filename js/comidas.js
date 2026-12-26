// Comida do dia a dia com medida de casa, e o leitor de frase: "dois ovos, pão com manteiga e um copo de leite".
// Valores por 100 g da TACO (4ª edição, Nepa/Unicamp). Os marcados com * no fim são de rótulo comum, porque a tabela não traz.
// id | nome | como a pessoa fala | kcal, proteína, carboidrato, gordura | medida=gramas (a primeira é a padrão) | quantas | desenho
import { RECEITAS, som, dist } from './motor.js';
import { nutreId } from './nutri.js';

const LISTA = `
arroz|Arroz branco|arroz/arroz branco/arroz cozido/arroz pronto|128,2.5,28.1,.2|colher=25,escumadeira=85,concha=100,xícara=150,prato=150|4|arrozp
integral|Arroz integral|arroz integral|124,2.6,25.8,1|colher=25,escumadeira=85,xícara=150,prato=150|4|integral
feijao|Feijão|feijao/feijao carioca/feijao marrom/feijao cozido|76,4.8,13.6,.5|concha=100,colher=25,xícara=180|1|feijao
feijaop|Feijão preto|feijao preto|77,4.5,14,.5|concha=100,colher=25,xícara=180|1|feijao
macarrao|Macarrão|macarrao/espaguete/massa/macarronada/penne/talharim/macarrao ao sugo/macarrao com molho|157,5.8,30.9,.9|prato=220,pegador=110,colher=30|1|macarrao*
bolonhesa|Macarrão à bolonhesa|macarrao a bolonhesa/macarrao com carne moida/macarrao bolonhesa|120,4.9,22.5,.9|prato=280,pegador=120|1|macarrao
miojo|Miojo|miojo/lamen/macarrao instantaneo|436,8.8,62.4,17.2|pacote=80|1|lamen
lasanha|Lasanha|lasanha|160,8.5,14,7.5|pedaço=220|1|lasanha*
nhoque|Nhoque|nhoque|181,5.9,36.8,1.9|prato=200,colher=30|1|macarrao
pure|Purê de batata|pure/pure de batata|106,1.9,15,4.2|colher=35|3|batata*
batata|Batata cozida|batata/batata cozida/batata inglesa|52,1.2,11.9,0|unidade=140,colher=30|1|batata
batatadoce|Batata-doce cozida|batata doce/batata doce cozida|77,.6,18.4,.1|unidade=150,fatia=40,colher=30|1|batatadoce
fritas|Batata frita|batata frita/batatas fritas/fritas/batatinha frita|267,5,35.6,13.1|porção=100,punhado=40|1|fritas
mandioca|Mandioca cozida|mandioca/aipim/macaxeira/mandioca cozida|125,.6,30.1,.3|pedaço=60,colher=30|2|mandioca
mandiocaf|Mandioca frita|mandioca frita/aipim frito/macaxeira frita|300,1.4,50.3,11.2|pedaço=40,porção=120|3|mandioca
farofa|Farofa|farofa|406,2.1,80.3,9.1|colher=15|2|farofa
farinha|Farinha de mandioca|farinha/farinha de mandioca|365,1.2,89.2,.3|colher=15|1|farofa
polenta|Polenta|polenta/angu|103,2.3,23.3,.3|pedaço=80,colher=35|2|fuba
cuscuz|Cuscuz de milho|cuscuz/cuscuz de milho/cuscuz nordestino|113,2.2,25.3,.7|pedaço=135,colher=30|1|flocao
pao|Pão francês|pao/pao frances/pao de sal/paozinho/pao na chapa/cacetinho|300,8,58.6,3.1|unidade=50,fatia=25|1|pao
paoforma|Pão de forma|pao de forma/pao de sanduiche|267,8.3,50.5,3.2|fatia=25,unidade=25|2|paoforma*
paointegral|Pão integral|pao integral/pao de forma integral|253,9.4,49.9,3.7|fatia=25,unidade=25|2|paoforma
torrada|Torrada|torrada|377,10.5,74.6,3.3|unidade=10|3|paoforma
paoqueijo|Pão de queijo|pao de queijo/pao queijo/po queijo/paozinho de queijo|363,5.1,34.2,24.6|unidade=40|2|paoqueijo
tapioca|Tapioca sem recheio|tapioca/beiju|240,0,60,0|unidade=60|1|tapioca*
crepioca|Crepioca|crepioca|186,7.2,27.5,5|unidade=90|1|ovo*
panqueca|Panqueca|panqueca|180,8.5,16,9|unidade=100|1|panqueca*
wrap|Pão folha|pao folha/pao sirio/pao arabe/rap 10/rap10/tortilha/wrap|310,8.5,52,7.5|unidade=40|1|wrap*
aveia|Aveia|aveia|394,13.9,66.6,8.5|colher=10,xícara=80|3|aveia
granola|Granola|granola|420,10,66,13|colher=12,xícara=90|3|aveia*
cereal|Cereal de milho|cereal/sucrilhos/cereal matinal|377,4.7,88.8,.7|xícara=30,tigela=40|1|milho
recheado|Bolacha recheada|bolacha recheada/biscoito recheado/oreo/trakinas/negresco/passatempo|472,6.4,70.5,19.6|unidade=13,pacote=130|3|biscoito
maisena|Bolacha maisena|bolacha/biscoito/bolacha maisena/biscoito maisena/bolacha maria/bolacha doce|443,8.1,75.2,12|unidade=5|5|biscoito
creamcracker|Bolacha água e sal|bolacha agua e sal/bolacha de agua e sal/cream cracker/bolacha salgada/biscoito salgado/bolacha de sal|432,10.1,68.7,14.4|unidade=6|5|biscoito
wafer|Bolacha wafer|wafer/bolacha wafer/bis|502,5.6,67.5,24.7|unidade=8|3|biscoito
polvilho|Biscoito de polvilho|biscoito de polvilho/polvilho|438,1.3,80.5,12.2|punhado=15|2|biscoito
bolo|Bolo simples|bolo/bolo de fuba/bolo de milho/bolo de laranja/bolo de coco|333,5.7,52.3,11.3|fatia=60,pedaço=60|1|bolo
bolochoc|Bolo de chocolate|bolo de chocolate/brownie|410,6.2,54.7,18.5|fatia=60,pedaço=60|1|bolochoc
bolocenoura|Bolo de cenoura com chocolate|bolo de cenoura/bolo de cenoura com chocolate|370,5,50,17|fatia=70,pedaço=70|1|bolochoc*
pipoca|Pipoca|pipoca|448,9.9,70.3,15.9|tigela=40,xícara=10,saco=50|1|pipoca
pamonha|Pamonha|pamonha|171,2.6,30.7,4.8|unidade=160|1|milho
canjica|Canjica|canjica/munguza|112,2.4,23.6,1.2|concha=130,copo=200|1|sopa
curau|Curau|curau|78,2.4,13.9,1.6|copo=200,colher=30|1|sopa
misto|Misto-quente|misto quente/misto/queijo quente/torrada com presunto e queijo|255,13,25,12|unidade=105|1|paoforma*
natural|Sanduíche natural|sanduiche natural/sanduiche/lanche natural/sanduiche de frango|215,12,20,9.5|unidade=150|1|paoforma*
xburger|X-burger|x burger/x burguer/xburguer/xis burguer/xis burger/chis burguer/sanduiche de hamburguer/xburger/cheeseburger/cheese burger/hamburguer/hamburger/burger/big mac|255,14,24,11.5|unidade=180|1|hamburguer*
xsalada|X-salada|x salada/xsalada/xis salada/x bacon/xbacon/x egg|245,12.5,19,13.5|unidade=230|1|hamburguer*
xtudo|X-tudo|x tudo/xtudo/xis tudo|250,13.5,18,13.8|unidade=350|1|hamburguer*
hotdog|Cachorro-quente|cachorro quente/hot dog/hotdog/dogao/dog|240,8.5,25,12|unidade=200|1|hotdog*
pizza|Pizza de muçarela|pizza/pizza de mucarela/pizza de queijo/pizza de mussarela/pizza marguerita|270,12,31,11|fatia=110,pedaço=110,unidade=880|2|pizza*
pizzacal|Pizza de calabresa|pizza de calabresa/pizza calabresa/pizza de pepperoni|285,12.5,29,13.5|fatia=115,pedaço=115,unidade=920|2|pizza*
pizzafrango|Pizza de frango|pizza de frango/pizza portuguesa/pizza de frango com catupiry/pizza de portuguesa|250,12.5,26,11|fatia=125,pedaço=125,unidade=1000|2|pizza*
pastel|Pastel de carne|pastel/pastel de carne/pastel de frango/pastel de pizza|388,10.1,43.8,20.1|unidade=90|1|pastel
pastelq|Pastel de queijo|pastel de queijo|422,8.7,48.1,22.7|unidade=90|1|pastel
coxinha|Coxinha|coxinha|283,9.6,34.5,11.8|unidade=80|1|coxinha
quibe|Quibe frito|quibe/kibe/quibe frito|254,14.9,12.3,15.8|unidade=75|1|quibe
quibea|Quibe assado|quibe assado/quibe de forno|136,14.6,12.9,2.7|pedaço=100|1|quibe
esfiha|Esfiha|esfiha/esfirra/sfiha|250,11,33,8.5|unidade=80|2|esfiha*
empada|Empada|empada/empadinha/empadao|358,6.9,47.5,15.6|unidade=60,pedaço=150|1|esfiha
assado|Salgado assado|salgado/salgado assado/enroladinho/joelho/hamburgao/italiano/folhado/croissant|300,9,36,13|unidade=90|1|paoqueijo*
croquete|Croquete|croquete/bolinho de carne|347,16.9,18.1,22.7|unidade=30|3|quibe
bolinhoarroz|Bolinho de arroz|bolinho de arroz|274,8,41.7,8.3|unidade=40|3|quibe
salgadinho|Salgadinho de festa|salgadinho/salgadinhos/bolinha de queijo/risole/salgadinho de festa/minicoxinha/mini coxinha|320,8,30,18|unidade=20|5|coxinha*
chips|Salgadinho de pacote|chips/doritos/ruffles/cheetos/salgadinho de pacote/batata chips/fandangos|543,5.6,51.2,36.6|pacote=45,punhado=20|1|batatapalha
acaraje|Acarajé|acaraje|289,8.3,19.1,19.9|unidade=150|1|quibe
vatapa|Vatapá|vatapa|255,6,9.7,23.2|colher=45,concha=120|2|sopa
moqueca|Moqueca|moqueca/moqueca de peixe|110,11,4,5.5|concha=150|2|sopa*
tacaca|Tacacá|tacaca|47,7,3.4,.4|cuia=500|1|sopa
manicoba|Maniçoba|manicoba|134,10,3.4,8.7|concha=140|2|sopa
barreado|Barreado|barreado|165,18.3,.2,9.5|concha=140|1|sopa
dobradinha|Dobradinha|dobradinha|125,19.8,0,4.4|concha=140|2|sopa
feijoada|Feijoada|feijoada|117,8.7,11.6,6.5|concha=140,prato=350|2|feijao
estrofrango|Estrogonofe de frango|estrogonofe/estrogonofe de frango/strogonoff/strogonofe/strogonoff de frango/strogonofe de frango|157,17.6,2.6,8|concha=130,colher=35|1|estro
estrocarne|Estrogonofe de carne|estrogonofe de carne/strogonoff de carne/strogonofe de carne|173,15,3,10.8|concha=130,colher=35|1|estro
tropeiro|Feijão tropeiro|feijao tropeiro/tropeiro/tutu/tutu de feijao|152,10.2,19.6,6.8|colher=35,concha=130|4|feijao
baiao|Baião de dois|baiao de dois/baiao|136,6.2,20.4,3.2|colher=35,prato=250|5|arrozp
carreteiro|Arroz carreteiro|arroz carreteiro/carreteiro/galinhada/risoto/arroz temperado/arroz de forno|154,10.8,11.6,7.1|colher=35,prato=250|5|arrozp
vacaatolada|Vaca atolada|vaca atolada|145,5.1,10.1,9.3|concha=140|2|sopa
virado|Virado à paulista|virado a paulista/virado|307,10.2,14.1,25.6|prato=250|1|feijao
yakisoba|Yakisoba|yakisoba|113,7.5,18.3,2.6|prato=350,caixinha=450|1|macarrao
salpicao|Salpicão|salpicao|148,13.9,4.6,7.8|colher=35|3|salada
maionesesalada|Salada de maionese|salada de maionese/maionese de batata/salada de batata|96,1.1,8.9,7|colher=35|3|batata
salada|Salada de folhas|salada/salada verde/salada de alface/folhas/salada de folhas/alface e tomate/salada de alface e tomate|15,1.3,2.5,.2|prato=80|1|salada*
legumes|Legumes cozidos|legumes/legumes cozidos/legumes no vapor/verduras/verdura|35,2,7.1,.3|colher=30|3|brocolis
sopa|Sopa de legumes|sopa/sopa de legumes/caldo|45,2,7,1.1|prato=320,concha=130|1|sopa*
canja|Canja|canja/sopa de frango/canja de galinha|55,4.5,6,1.3|prato=320,concha=130|1|sopa*
caldoverde|Caldo verde|caldo verde/caldo de mandioca/caldinho de feijao/caldo de feijao|75,3.2,8,3.4|prato=300,concha=130,copo=200|1|sopa*
ovo|Ovo cozido|ovo/ovo cozido|146,13.3,.6,9.5|unidade=50|1|ovo
ovofrito|Ovo frito|ovo frito/ovo estrelado|240,15.6,1.2,18.6|unidade=50|1|ovofrito
ovomexido|Ovos mexidos|ovo mexido/omelete simples|165,12,1.6,12|unidade=55|2|ovofrito*
omelete|Omelete com queijo|omelete/omelete de queijo/omelete com queijo|268,15.6,.4,22|unidade=130|1|ovofrito
clara|Clara de ovo|clara/clara de ovo|59,13.4,0,.1|unidade=33|3|ovo
frango|Frango grelhado|frango/frango grelhado/peito de frango/file de frango/frango desfiado/peito de frango grelhado/frango em cubos/file de frango grelhado|159,32,0,2.5|filé=100,pedaço=60,colher=20|1|frango
frangoassado|Frango assado com pele|frango assado/coxa de frango/sobrecoxa/coxa/coxa e sobrecoxa/frango frito/galeto|215,28.5,.1,10.4|pedaço=100|1|frango
frangoemp|Frango à milanesa|frango a milanesa/frango empanado/bife de frango empanado/parmegiana de frango/frango a parmegiana|221,28.5,7.5,7.8|filé=130|1|frango
nuggets|Nuggets|nugget/empanado de frango/nuggets|245,13,18,13|unidade=20|5|frango*
asinha|Asinha de frango|asinha/asa de frango/tulipa/asinha de frango|290,27,0,19.5|unidade=35|3|frango*
coracao|Coração de galinha|coracao de galinha/coracao/coracaozinho|207,22.4,.6,12.1|espeto=70,unidade=6|1|carne
bife|Bife grelhado|bife/carne/carne grelhada/bife grelhado/file mignon/alcatra/contrafile/patinho/bife acebolado/carne vermelha|194,35.9,0,4.5|bife=100,pedaço=50,fatia=40|1|carne
bifemil|Bife à milanesa|bife a milanesa/bife empanado/parmegiana/file a parmegiana/bife a parmegiana/milanesa|352,20.6,12.2,24|bife=130|1|carne
picanha|Picanha|picanha/churrasco/maminha/fraldinha|289,26.4,0,19.5|fatia=50|3|carne
moida|Carne moída|carne moida/picadinho|212,26.7,0,10.9|colher=30,concha=120|3|moida
carnepanela|Carne de panela|carne de panela/carne cozida/carne assada/musculo/acem/lagarto|215,27.3,0,10.9|pedaço=50,fatia=50|2|carne
costela|Costela bovina|costela/costela de boi/costela bovina|373,28.8,0,27.7|pedaço=100|1|carne
carneseca|Carne-seca|carne seca/carne de sol/charque/jaba|263,36.4,0,11.9|colher=25|3|carne
figado|Fígado|figado/bife de figado/figado acebolado|225,29.9,4.2,9|bife=100|1|carne
bisteca|Bisteca de porco|bisteca/porco/carne de porco/carne suina/bisteca de porco|280,28.9,0,17.4|unidade=100,pedaço=60|1|porco
lombo|Lombo de porco|lombo/lombo de porco|210,35.7,0,6.4|fatia=60|2|porco
pernil|Pernil|pernil|262,32.1,0,13.9|fatia=60|2|porco
costelinha|Costelinha de porco|costelinha/costela de porco/costelinha de porco|402,30.2,0,30.3|pedaço=60|2|porco
linguica|Linguiça|linguica/calabresa/linguica toscana/toscana/linguica calabresa|296,23.2,0,21.9|gomo=60,fatia=8,pedaço=30|1|linguica
linguicaf|Linguiça de frango|linguica de frango|244,18.2,0,18.4|gomo=60|1|linguica
salsicha|Salsicha|salsicha|257,12,3.5,21.5|unidade=50|1|salsicha*
bacon|Bacon frito|bacon/torresmo|541,37,1.4,42|fatia=10,colher=10|2|bacon*
presunto|Presunto|presunto|94,14.3,2.1,2.7|fatia=15|2|presunto
peru|Peito de peru|peito de peru/peru/blanquet|105,19,2.5,2|fatia=15|3|presunto*
mortadela|Mortadela|mortadela|269,12,5.8,21.6|fatia=15|2|presunto
salame|Salame|salame|398,25.8,2.9,30.6|fatia=5|5|linguica
peixe|Peixe assado ou grelhado|peixe/tilapia/merluza/pescada/peixe grelhado/peixe assado/file de peixe/tilapia grelhada/file de tilapia|122,26.6,0,.9|filé=120,posta=120,pedaço=60|1|peixe
peixefrito|Peixe frito|peixe frito/peixe empanado/isca de peixe/tilapia frita|192,26.9,0,8.5|filé=120,posta=120,pedaço=40|1|peixe
salmao|Salmão|salmao/salmao grelhado|229,23.9,0,14|filé=120,posta=120|1|peixe
atum|Atum em lata|atum/lata de atum/atum em lata|166,26.2,0,6|lata=120,colher=20|1|atum
sardinha|Sardinha em lata|sardinha/sardinha em lata|285,15.9,0,24|lata=85,unidade=33|1|sardinha
camarao|Camarão|camarao|90,19,0,1|porção=100,unidade=10|1|camarao
sushi|Sushi|sushi/hot roll/uramaki/hossomaki/niguiri/comida japonesa/japones|150,5.5,25,2.6|peça=25|8|sushi*
temaki|Temaki|temaki|175,9,21,6|unidade=150|1|sushi*
sashimi|Sashimi|sashimi|170,19.3,0,9.7|fatia=15|5|peixe
lentilha|Lentilha|lentilha|93,6.3,16.3,.5|concha=100,colher=25|1|lentilha
grao|Grão-de-bico|grao de bico/homus|130,7,20,2.2|colher=25,concha=100|3|grao*
ervilha|Ervilha|ervilha|74,4.6,13.4,.4|colher=20|2|ervilha
milho|Milho|milho/milho verde|98,3.2,17.1,2.4|colher=20,espiga=100|2|milho
tofu|Tofu|tofu|64,6.6,2.1,4|pedaço=80,fatia=40|1|ricota
whey|Whey|whey/whey protein/scoop de whey/proteina em po/uei/wei/wey/ueiprotein/way|390,75,10,6|dose=30,colher=15|1|whey*
barraprot|Barra de proteína|barra de proteina/barrinha de proteina/barra proteica|360,32,32,12|unidade=45|1|barra*
barracereal|Barra de cereal|barra de cereal/barrinha de cereal/barrinha/nutry|390,5,72,9|unidade=22|1|barra*
hiper|Hipercalórico|hipercalorico/massa hipercalorica/hiper calorico|380,20,70,2.5|dose=80|1|whey*
leite|Leite integral|leite/leite integral/copo de leite|61,3.2,4.7,3.3|copo=200,xícara=200|1|leite*
leitedes|Leite desnatado|leite desnatado/leite semidesnatado|38,3.3,4.9,.6|copo=200,xícara=200|1|leite*
achocolatado|Leite com achocolatado|achocolatado/leite com chocolate/leite com nescau/leite com toddy/nescau/toddy/toddynho/chocolate quente|83,2.1,14.2,2.2|copo=200,caixinha=200|1|leite
cafeleite|Café com leite|cafe com leite/pingado/media/latte|35,1.9,2.9,1.7|xícara=200,copo=200|1|cafe*
cappuccino|Cappuccino|cappuccino/capuccino|75,2.6,11,2.3|xícara=200,copo=200|1|cafe*
iogurte|Iogurte natural|iogurte/iogurte natural/coalhada|51,4.1,1.9,3|pote=170,copo=200,colher=20|1|iogurte
iogurtefruta|Iogurte de fruta|iogurte de morango/iogurte de fruta/danone/iogurte com sabor/bebida lactea/yakult|70,2.7,9.7,2.3|pote=170,copo=200,garrafa=170|1|iogurte
iogurteprot|Iogurte proteico|iogurte proteico/yopro/iogurte com proteina/iogurte de whey|57,6,7.5,.1|garrafa=250|1|iogurte*
grego|Iogurte grego|iogurte grego/grego|120,5.5,14,4.5|pote=100|1|iogurte*
queijo|Queijo muçarela|queijo/mucarela/mussarela/queijo mussarela/queijo mucarela/queijo derretido|330,22.6,3,25.2|fatia=20,pedaço=30,colher=10|2|queijo
minas|Queijo minas|queijo minas/queijo branco/queijo fresco/queijo frescal/minas frescal|264,17.4,3.2,20.2|fatia=30|1|ricota
prato_q|Queijo prato|queijo prato/queijo cheddar/cheddar|360,22.7,1.9,29.1|fatia=20|2|queijo
coalho|Queijo coalho|queijo coalho/queijo de coalho|320,22,2.5,25|espeto=60,fatia=30|1|queijo*
parmesao|Queijo ralado|queijo ralado/parmesao|453,35.6,1.7,33.5|colher=8|1|parmesao
requeijao|Requeijão|requeijao/catupiry/requeijao cremoso|257,9.6,2.4,23.4|colher=20|1|requeijao*
creamcheese|Cream cheese|cream cheese/creme de queijo/polenguinho|280,5.5,4,27|colher=20|1|requeijao*
ricota|Ricota|ricota|140,12.6,3.8,8.1|fatia=30,colher=20|1|ricota
cottage|Cottage|cottage|98,11,3.4,4.3|colher=25|2|ricota*
manteiga|Manteiga|manteiga|726,.4,.1,82.4|colher de chá=5,colher=13|1|manteiga
margarina|Margarina|margarina|596,0,0,67.4|colher de chá=5,colher=13|1|manteiga
cremeleite|Creme de leite|creme de leite|221,1.5,4.5,22.5|colher=15,caixinha=200|1|creme
condensado|Leite condensado|leite condensado/leite moca|313,7.7,57,6.7|colher=20|1|creme
docedeleite|Doce de leite|doce de leite|306,5.5,59.5,6|colher=20|1|doce
sorvete|Sorvete|sorvete/casquinha/sorvete de massa|207,3.5,24,11|bola=60,pote=100|2|sorvete*
picole|Picolé de fruta|picole/geladinho/sacole/chup chup|95,.1,24,.1|unidade=60|1|sorvete*
acai|Açaí na tigela|acai/acai na tigela/tigela de acai/copo de acai|110,.7,21.5,3.7|tigela=300,copo=300|1|acai
banana|Banana|banana/banana prata/banana nanica|98,1.3,26,.1|unidade=75|1|banana
maca|Maçã|maca|56,.3,15.2,0|unidade=130|1|maca
laranja|Laranja|laranja/bergamota/ponkan/mexerica/tangerina|37,1,8.9,.1|unidade=130|1|laranja
mamao|Mamão|mamao/papaia|40,.5,10.4,.1|fatia=120,unidade=280|1|mamao
manga|Manga|manga|51,.9,12.8,.2|unidade=200,fatia=60|1|manga
melancia|Melancia|melancia|33,.9,8.1,0|fatia=200|1|melancia
melao|Melão|melao|29,.7,7.5,0|fatia=150|1|melancia
abacaxi|Abacaxi|abacaxi|48,.9,12.3,.1|fatia=75|2|abacaxi
morango|Morango|morango|30,.9,6.8,.3|unidade=12,xícara=140|8|morango
uva|Uva|uva|53,.7,13.6,.2|unidade=8,cacho=150,punhado=60|15|uva
pera|Pera|pera|53,.6,14,.1|unidade=130|1|maca
kiwi|Kiwi|kiwi|51,1.3,11.5,.6|unidade=75|1|kiwi
goiaba|Goiaba|goiaba|54,1.1,13,.4|unidade=150|1|manga
abacate|Abacate|abacate/avocado/guacamole|96,1.2,6,8.4|colher=30,unidade=300|3|abacate
ameixa|Ameixa|ameixa|53,.8,13.9,0|unidade=40|2|uva
pessego|Pêssego|pessego|36,.8,9.3,0|unidade=100|1|manga
caqui|Caqui|caqui|71,.4,19.3,.1|unidade=110|1|laranja
frutas|Salada de frutas|salada de frutas/salada de fruta/fruta/frutas|55,.7,14,.2|tigela=160,xícara=130|1|morango*
passas|Uva-passa|uva passa/passas|300,3,79,.5|colher=15|1|uva*
cafe|Café sem açúcar|cafe/cafezinho/cafe preto/cafe sem acucar/expresso/cafe expresso|9,.7,1.5,.1|xícara=50,copo=150|1|cafe
cha|Chá sem açúcar|cha/cha mate/cha verde/mate/chimarrao/terere|3,0,.6,.1|xícara=200,copo=200|1|cafe
acucar|Açúcar|acucar|387,.3,99.5,0|colher de chá=5,colher=12|1|acucar
adocante|Adoçante|adocante|0,0,0,0|gota=0|5|acucar*
sucolaranja|Suco de laranja natural|suco de laranja/suco natural/suco de laranja natural|33,.7,7.6,.1|copo=250|1|suco
suco|Suco de caixinha|suco/suco de uva/suco de caixinha/nectar/refresco/suco de maracuja/suco de abacaxi/suco de caju|48,.2,11.7,0|copo=250,caixinha=200|1|suco*
refri|Refrigerante|refrigerante/refri/coca/coca cola/pepsi/fanta/sprite/soda/tubaina|34,0,8.7,0|lata=350,copo=250,garrafa=600|1|refri
refrizero|Refrigerante zero|refrigerante zero/refri zero/coca zero/coca cola zero/guarana zero/refrigerante diet/coca diet/pepsi zero/sprite zero|0,0,0,0|lata=350,copo=250,garrafa=600|1|refri*
guarana|Guaraná|guarana|39,0,10,0|lata=350,copo=250,garrafa=600|1|refri
energetico|Energético|energetico/red bull/monster|45,0,11,0|lata=250|1|refri*
isotonico|Isotônico|isotonico/gatorade/powerade|26,0,6.4,0|garrafa=500|1|suco
cococagua|Água de coco|agua de coco|22,0,5.3,0|copo=250,unidade=300|1|coco
caldocana|Caldo de cana|caldo de cana/garapa|65,0,18.2,0|copo=300|1|suco
vitamina|Vitamina de fruta|vitamina/vitamina de banana/vitamina de abacate/smoothie|75,2.8,12,2.1|copo=300|1|suco*
milkshake|Milk-shake|milk shake/milkshake|155,3.6,22,6|copo=300|1|sorvete*
cerveja|Cerveja|cerveja/chopp/chope/breja/long neck/cervejinha/latao/cerveja long neck/lata de cerveja|41,.6,3.3,0|lata=350,garrafa=600,copo=300|1|cerveja
cervejazero|Cerveja zero álcool|cerveja zero/cerveja sem alcool/cerveja zero alcool|24,.3,5.4,0|lata=350,garrafa=330|1|cerveja*
vinho|Vinho|vinho/espumante|85,.1,2.6,0|taça=150|1|vinho*
cachaca|Cachaça|cachaca/pinga|216,0,0,0|dose=50|1|vinho
destilado|Destilado|whisky/vodka/gin/tequila/rum/uisque|231,0,0,0|dose=50|1|vinho*
caipirinha|Caipirinha|caipirinha/caipiroska/drink/drinque|145,.1,18,0|copo=200|1|suco*
chocolate|Chocolate ao leite|chocolate/chocolate ao leite/barra de chocolate|540,7.2,59.6,30.3|quadradinho=6,barra=90,unidade=25|4|chocolate
chocamargo|Chocolate meio amargo|chocolate amargo/chocolate meio amargo/chocolate 70|475,4.9,62.4,29.9|quadradinho=6,barra=90|4|chocolate
bombom|Bombom|bombom/trufa/sonho de valsa/ferrero|540,6,56,32|unidade=20|1|doce*
brigadeiro|Brigadeiro|brigadeiro/beijinho/docinho/doce/docinho de festa|380,5,56,15|unidade=20|2|doce*
pacoca|Paçoca|pacoca/pe de moleque|487,16,52.4,26.1|unidade=20|1|doce
pudim|Pudim|pudim/flan/manjar|215,5.5,34,6.5|fatia=100|1|pudim*
mousse|Mousse|mousse/musse/pave/torta doce/torta de limao/cheesecake|270,4.5,32,14|fatia=100,taça=100|1|pudim*
goiabada|Goiabada|goiabada|269,.6,74.1,0|fatia=30|1|doce
cocada|Cocada|cocada|449,1.1,81.4,13.6|unidade=40|1|doce
mel|Mel|mel|309,0,84,0|colher=15,colher de chá=7|1|mel
gelatina|Gelatina|gelatina|61,1.4,14,0|pote=100|1|pudim*
sonho|Sonho ou donut|sonho/donut/churros/bomba de chocolate/carolina|385,6.5,45,19.5|unidade=80|1|bolochoc*
geleia|Geleia|geleia|250,.4,63,0|colher=15|1|mel*
azeite|Azeite ou óleo|azeite/oleo/azeite de oliva/fio de azeite|884,0,0,100|colher de chá=4,colher=12|1|azeite
maionese|Maionese|maionese|302,.6,7.9,30.5|colher=12|1|maionese
ketchup|Ketchup|ketchup/catchup/barbecue|105,1.2,25,.2|colher=15|1|ketchup*
mostarda|Mostarda|mostarda|66,4,5,3.5|colher=12|1|mostarda*
molho|Molho de tomate|molho de tomate/molho/extrato de tomate|38,1.4,7.7,.9|concha=100,colher=20|1|molho
shoyu|Shoyu|shoyu/molho de soja|61,3.3,11.6,.3|colher=15|1|shoyu
amendoim|Amendoim torrado|amendoim|606,22.5,18.7,54|punhado=25,colher=15|1|amendoim
pastaamendoim|Pasta de amendoim|pasta de amendoim/manteiga de amendoim|590,25,20,48|colher=15|1|amendoim*
caju|Castanha-de-caju|castanha/castanha de caju/castanhas/mix de castanhas/oleaginosas|570,18.5,29.1,46.3|punhado=25,unidade=2.5|1|amendoim
para|Castanha-do-pará|castanha do para/castanha do brasil|643,14.5,15.1,63.5|unidade=4|2|amendoim
amendoas|Amêndoas e nozes|amendoa/noz/nozes|581,18.6,29.5,47.3|punhado=20,unidade=1.2|1|amendoim
chia|Chia ou linhaça|chia/linhaca/gergelim|495,14.1,43.3,32.3|colher=10|1|aveia
tomate|Tomate|tomate|15,1.1,3.1,.2|unidade=120,fatia=15|1|tomate
cenoura|Cenoura|cenoura|34,1.3,7.7,.2|unidade=90,colher=15|1|cenoura
brocolis|Brócolis|brocolis/couve flor|25,2.1,4.4,.5|colher=25,xícara=80|3|brocolis
couve|Couve refogada|couve/couve refogada/espinafre refogado|90,1.7,8.7,6.6|colher=20|2|couve
beterraba|Beterraba|beterraba|32,1.3,7.2,.1|colher=20,fatia=15|3|beterraba
abobrinha|Abobrinha refogada|abobrinha/berinjela/chuchu/abobrinha refogada|24,1.1,4.2,.8|colher=30|2|abobrinha
abobora|Abóbora cozida|abobora/jerimum/moranga|48,1.4,10.8,.7|colher=36,pedaço=60|2|abobora
quiabo|Quiabo ou vagem|quiabo/vagem|30,1.9,6.4,.3|colher=25|3|quiabo
repolho|Repolho|repolho/repolho refogado|17,.9,3.9,.1|colher=20|3|repolho
pepino|Pepino|pepino|10,.9,2,0|fatia=8,unidade=200|6|pepino
alface|Alface|alface/rucula/agriao|11,1.3,1.7,.2|folha=10,prato=50|3|alface
azeitona|Azeitona|azeitona|137,.9,4.1,14.2|unidade=4|5|azeitona
palha|Batata palha|batata palha|560,5,48,38|colher=8,punhado=15|2|batatapalha*
vinagrete|Vinagrete|vinagrete/molho de campanha|45,.8,4.5,2.7|colher=20|2|tomate*
panetone|Panetone|panetone|360,7.5,52,13.5|fatia=80|1|bolo*
chocotone|Chocotone|chocotone|410,7,51,19.5|fatia=80|1|bolochoc*
rabanada|Rabanada|rabanada|300,7,35,14.5|unidade=60|2|bolo*
chester|Chester ou peru assado|chester/peru assado/peru de natal|163,26.2,0,5.7|fatia=50|2|frango
tender|Tender|tender|145,20,2,6.3|fatia=40|2|presunto*
burrito|Burrito ou taco|burrito/taco/quesadilla/nacho|215,9.5,24,9|unidade=180|1|wrap*
bolinhochuva|Bolinho de chuva|bolinho de chuva/rosquinha|360,6,49,15.5|unidade=20|4|paoqueijo*
sucoverde|Suco verde|suco verde/suco detox|38,1,8.5,.3|copo=250|1|sucoverde*
cebola|Cebola refogada|cebola/cebola refogada|70,1.5,9,3.4|colher=20|1|cebola*`;
const seca = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// singular do jeito mais simples: vale igual pra lista e pra fala, então não precisa ser português perfeito
const FIXA = new Set(['mais', 'bis', 'gas', 'red', 'chips', 'big', 'dose', 'tres', 'seis', 'dois', 'duas']);
const um = w => FIXA.has(w) || w.length < 3 ? w : /oes$|aes$/.test(w) ? w.slice(0, -3) + 'ao' : /[^s]eis$/.test(w) ? w.slice(0, -3) + 'el' : /ais$/.test(w) ? w.slice(0, -3) + 'al' : /ns$/.test(w) ? w.slice(0, -2) + 'm' : /(?:r|z)es$/.test(w) ? w.slice(0, -2) : /[^s]s$/.test(w) ? w.slice(0, -1) : w;
const palavras = s => (seca(s).replace(/(refrigerante|refri|coca|cola|pepsi|guarana|sprite|cerveja) 0\b/g, '$1 zero').replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)\s*(g|gr|gramas?|kg|ml|l)\b/g, '$1 $2 ').replace(/x[- ](?=burg|salada|tudo|bacon|egg)/g, 'x').replace(/[-/]/g, ' ').match(/\d+\.\d+|\d+|[a-z]+|[,;.+\n½¼]/g) || []).map(um);

export const COMIDAS = new Map(), NOMES = new Map(); let maior = 1;
const poeNome = (s, c) => { const w = palavras(s); if (!w.length) return; const k = w.join(' '); if (!NOMES.has(k)) NOMES.set(k, c); maior = Math.max(maior, w.length); };
for (const l of LISTA.trim().split('\n')) {
  const [id, n, sin, v, med, q, d] = l.split('|'), un = {}; med.split(',').forEach(x => { const [a, b] = x.split('='); un[a] = +b; });
  const c = { id, n, v: v.split(',').map(Number), un, u: Object.keys(un)[0], q: +q, d: d.replace('*', ''), rotulo: d.endsWith('*') }; COMIDAS.set(id, c); for (const s of sin.split('/')) poeNome(s, c);
}
// as receitas daqui também valem: "comi escondidinho de carne moída"
export const daReceita = r => { const n = nutreId(r.id); return { id: 'r:' + r.id, r: r.id, n: r.n, v: [n.k, n.p, n.c, n.g], un: { 'porção': 100 }, u: 'porção', q: 1, d: '' }; };
for (const r of RECEITAS) { let c = null; const L = { get id() { return 'r:' + r.id; }, preguica: () => c ||= daReceita(r) }; poeNome(r.n, L); }
const abre = c => c.preguica ? c.preguica() : c;
export const acha = id => id.startsWith('r:') ? daReceita(RECEITAS.find(r => r.id === id.slice(2))) : COMIDAS.get(id);

/* medidas */
const PLURAL = { colher: 'colheres', 'colher de chá': 'colheres de chá', pão: 'pães', porção: 'porções', gota: 'gotas' }, FEM = /^(colher|escumadeira|concha|xícara|fatia|porção|unidade|barra|caixinha|garrafa|lata|taça|dose|tigela|cuia|espiga|posta|bola|peça|gota)/;
const FRACAO = { .25: '¼', .5: '½', .75: '¾' };
export const quanto = q => { const i = Math.floor(q + .001), f = Math.round((q - i) * 4) / 4; return f === 1 ? String(i + 1) : (i || !f ? i : '') + (FRACAO[f] || ''); };
export const medida = (c, q, u) => u === 'g' || u === 'ml' ? `${Math.round(q)} ${u}` : `${quanto(q)} ${q > 1.2 ? PLURAL[u] || u + 's' : u}`;
export const feminino = u => FEM.test(u);
const GERAL = { colher: 15, 'colher de chá': 5, escumadeira: 85, concha: 120, 'xícara': 160, copo: 220, prato: 250, fatia: 30, 'pedaço': 60, unidade: 0, 'porção': 0, lata: 350, garrafa: 500, punhado: 30, pote: 150, tigela: 250, cuia: 300, bola: 60, espeto: 80, dose: 30, 'taça': 150, 'filé': 120, bife: 100, gomo: 60, barra: 40, pacote: 80, 'pegador': 110, espiga: 100, 'peça': 25, caixinha: 200, cacho: 150, gota: 0, saco: 50, quadradinho: 6, posta: 120 };
export const pesa = (c, q, u) => u === 'g' || u === 'ml' ? q : q * (c.un[u] ?? (GERAL[u] || c.un[c.u]));
export function conta(c, q, u) { const g = pesa(c, q, u) / 100, [k, p, h, l] = c.v; return { k: Math.round(k * g), p: +(p * g).toFixed(1), c: +(h * g).toFixed(1), g: +(l * g).toFixed(1) }; }
export const passo = (c, q, u) => u === 'g' || u === 'ml' ? 10 : /^(colher|quadradinho|gota)/.test(u) || c.un[u] < 20 ? 1 : .5;

/* leitor de frase */
const NUM = { meio: .5, meia: .5, um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100, cento: 100, duzentos: 200, duzento: 200, trezento: 300, quatrocento: 400, quinhento: 500, '½': .5, '¼': .25, duplo: 2, dupla: 2 };
const UN = { colher: 'colher', colherada: 'colher', escumadeira: 'escumadeira', concha: 'concha', xicara: 'xícara', caneca: 'xícara', copo: 'copo', prato: 'prato', fatia: 'fatia', rodela: 'fatia', pedaco: 'pedaço', unidade: 'unidade', porcao: 'porção', lata: 'lata', latinha: 'lata', garrafa: 'garrafa', garrafinha: 'garrafa', punhado: 'punhado', pote: 'pote', potinho: 'pote', tigela: 'tigela', cuia: 'cuia', bola: 'bola', espeto: 'espeto', espetinho: 'espeto', dose: 'dose', scoop: 'dose', medida: 'dose', taca: 'taça', file: 'filé', bife: 'bife', gomo: 'gomo', barra: 'barra', barrinha: 'barra', pacote: 'pacote', pacotinho: 'pacote', saquinho: 'pacote', pegador: 'pegador', espiga: 'espiga', peca: 'peça', caixinha: 'caixinha', cacho: 'cacho', gota: 'gota', saco: 'saco', quadradinho: 'quadradinho', posta: 'posta', grama: 'g', g: 'g', gr: 'g', ml: 'ml', mililitro: 'ml', kg: 'kg', quilo: 'kg', litro: 'litro', l: 'litro' };
const TAMANHO = { pratao: ['prato', 1.4], pratinho: ['prato', .6], copao: ['copo', 1.6], copinho: ['copo', .6], pedacinho: ['pedaço', .6], pedacao: ['pedaço', 1.5], fatiazinha: ['fatia', .7], colherzinha: ['colher de chá', 1], tigelinha: ['tigela', .6] };
const SOLTAS = new Set(', ; . + \n de do da com e mais a o as os no na num numa ao em por pra eu comi tomei bebi almocei jantei lanchei hoje agora ontem cedo noite tarde manha cafe_da almoco janta lanche foi tambem depois ainda so uns umas pouco pouquinho bem quase grande pequeno pequena medio media cheio cheia raso rasa cozido cozida assado assada frito frita grelhado grelhada quente gelado gelada caseiro caseira natural normal branco branca preto preta puro pura light integral tipo sopa cha servir ali que tinha era meu minha comendo tomando bebendo comer tomar vou ia dia teve tive um_pouco marmita nada mesma mesmo cada par'.split(' '));
const CIMA = new Set(['manteiga', 'margarina', 'requeijao', 'creamcheese', 'queijo', 'minas', 'prato_q', 'presunto', 'peru', 'mortadela', 'salame', 'mel', 'geleia', 'docedeleite', 'pastaamendoim', 'ricota', 'ovo', 'ovofrito', 'acucar']);
// devolve { itens: [{ c, q, u }], agua: ml, sobra: [palavras que não reconheci] }
export function leComida(txt) {
  const w = palavras(txt), itens = [], sobra = []; let q = null, u = null, agua = 0, sem = false, fator = 1, com = false, i = 0, antesE = false, solta = [];
  // "um açaí de 300 ml", "sushi 12 peças": a medida veio depois da comida
  const depois = () => { const a = itens.at(-1); if (!a || q == null || u == null || a.fixo) return; let v = q, m = u; if (m === 'kg') { m = 'g'; v *= 1000; } if (m === 'litro') { m = 'ml'; v *= 1000; } a.q = (m === 'g' || m === 'ml') && a.q > 1 && /^(unidade|bife|filé|fatia|pedaço|lata|copo|garrafa|gomo)$/.test(a.u) && Number.isInteger(a.q) && a.dito ? v * a.q : v; a.u = m; a.fixo = true; q = u = null; };
  const limpa = () => { q = u = null; fator = 1; com = false; }, guarda = () => { if (solta.length) sobra.push(solta.join(' ')); solta = []; };
  while (i < w.length) {
    // 1. comida, do nome mais comprido pro mais curto
    let c = null, n = 0; for (n = Math.min(maior, w.length - i); n > 0; n--) { c = NOMES.get(w.slice(i, i + n).join(' ')); if (c) break; }
    // "um copo de leite", "bife" sozinho é comida; "bife de frango" é medida. "cha" depois de colher é a colher
    if (c && n === 1 && UN[w[i]] && (w[i + 1] === 'de' || q != null && UN[w[i + 1]] === undefined && NOMES.has(w[i + 1])) && w[i] !== 'bife') c = null;
    if (c && w[i] === 'cha' && u === 'colher' && w[i - 1] === 'de') { u = 'colher de chá'; i++; continue; }
    if (c && w[i] === 'sopa' && u === 'colher' && w[i - 1] === 'de') { i++; continue; }
    if (c && n === 1 && /^(cafe)$/.test(w[i]) && w[i + 1] === 'da' && w[i + 2] === 'manha') { guarda(); i += 3; limpa(); continue; }
    if (c) {
      guarda(); c = abre(c); if (c.id === 'salgadinho' && u === 'pacote') c = COMIDAS.get('chips'); if (c.id === 'ovo' && com && /^pao/.test(itens.at(-1)?.c.id)) c = COMIDAS.get('ovofrito'); if (sem) { sem = false; limpa(); i += n; continue; }
      if (/^(colher|copo|prato|xícara)$/.test(u) && c.un[u] == null && c.un['copo'] != null && u === 'xícara') u = 'copo';
      const veio = q != null || u != null, a = itens.at(-1); let qt = q ?? (u ? 1 : c.q), un = u;
      if (un === 'kg') { un = 'g'; qt *= 1000; } else if (un === 'litro') { un = 'ml'; qt *= 1000; } else if (!un) un = veio && !(c.u in GERAL && c.un.unidade == null) ? (c.un.unidade != null ? 'unidade' : c.u) : c.u;
      if (!veio && com && a && CIMA.has(c.id) && /^(unidade|fatia)$/.test(a.u) && a.q > 1) qt = c.q * (a.u === 'fatia' ? a.q / 2 : a.q);
      if (veio && !u && /^(colher|punhado|porção)$/.test(un) && q === 1) qt = Math.max(1, c.q); // "um arroz" é uma porção, não uma colher
      itens.push({ c, q: Math.max(.25, qt * fator), u: un, dito: q != null }); limpa(); i += n;
      // "bem grande", "pequeno" logo depois
      if (/^(grande|caprichado|caprichada|enorme)$/.test(w[i])) { itens.at(-1).q = Math.round(itens.at(-1).q * 1.4 * 2) / 2 || 1; i++; } else if (/^(pequeno|pequena|pequenininho|mini)$/.test(w[i])) { itens.at(-1).q = Math.max(.5, Math.round(itens.at(-1).q * .7 * 4) / 4); i++; }
      continue;
    }
    const t = w[i];
    if (t === 'agua') { guarda(); const l = u === 'litro' ? 1000 : u === 'ml' ? 1 : u === 'garrafa' ? 500 : 250; agua += Math.round((q ?? 1) * l * fator); limpa(); }
    else if (t === 'duzia') q = (q ?? 1) * 12;
    else if (/^\d/.test(t)) q = q != null && u == null && q >= 100 ? q + +t : +t;
    else if (NUM[t] != null && !(t === 'media')) { const v = NUM[t]; if (v === .5 && (u != null || q != null) && w[i - 1] === 'e') q = (q ?? 1) + .5; else if (q != null && w[i - 1] === 'e' && u == null && (q >= 20 && v < 10 || q >= 100)) q += v; else q = v; }
    else if (/^(grande|caprichado|caprichada)$/.test(t) && u) fator = 1.3;
    else if (TAMANHO[t]) { [u, fator] = TAMANHO[t]; }
    else if (UN[t]) { if (!(u === 'g' || u === 'ml')) u = UN[t]; }
    else if (t === 'sem') sem = true;
    else if (t === 'com' || t === 'mais' || t === '+') { guarda(); depois(); com = t === 'com'; }
    else if (/^[,;.\n]$/.test(t)) { guarda(); depois(); if (q == null || u == null) limpa(); }
    else if (t === 'e') { guarda(); if (!(NUM[w[i + 1]] != null && !NOMES.has(w[i + 2]) && w[i + 2] !== 'de' || w[i + 1] === 'meio' || w[i + 1] === 'meia')) depois(); if (q == null) com = false; }
    else if (!SOLTAS.has(t) && t.length > 2) { solta.push(t); }
    if (t !== 'sem' && sem && SOLTAS.has(t) === false && t !== 'sem') sem = false;
    i++;
  }
  guarda(); depois(); return { itens: itens.map(({ c, q, u }) => ({ c, q, u })), agua, sobra };
}
// Na voz, a palavra que não existe na lista vira a mais parecida pelo som: "arros" é arroz, "fejão" é feijão
const CEDILHA = { acai: 'açai', acucar: 'açucar', maca: 'maça', linguica: 'linguiça', pacoca: 'paçoca', cachaca: 'cachaça', mucarela: 'muçarela', adocante: 'adoçante', moca: 'moça', moqueca: 'moqueca' }, osso = s => s.replace(/[aeiou]/g, ''), soa = w => som(CEDILHA[w] || w);
let VOCAB = null; export function leComidaFalada(txt) {
  if (!VOCAB) { VOCAB = new Map(); for (const k of [...NOMES.keys(), ...Object.keys(NUM), ...Object.keys(UN), 'agua', 'com', 'sem']) for (const w of k.split(' ')) if (w.length > 2 && !VOCAB.has(w)) VOCAB.set(w, soa(w)); }
  const troca = w => { const u = um(w); if (w.length < 4 || VOCAB.has(u) || SOLTAS.has(u) || SOLTAS.has(w) || TAMANHO[u] || /\d/.test(w)) return w; const s = som(w); let m = w, mv = 9; for (const [v, t] of VOCAB) { if (Math.abs(t.length - s.length) > 1) continue; const d = s === t ? 0 : t.length >= 5 ? dist(s, t) : t.length === 4 && s.length > 3 && NOMES.has(v) && osso(s) === osso(t) ? dist(s, t) : 9, n = d + (NOMES.has(v) ? 0 : .3); if (d <= (t.length >= 8 ? 2 : 1) && n < mv) { mv = n; m = v; } } return m; };
  // "a sair" é açaí: junta a sobra curta com a palavra seguinte
  const colado = l => { const o = []; for (let i = 0; i < l.length; i++) { const a = l[i], b = l[i + 1]; if (b && /^[a-z]{1,2}$/.test(a) && /^[a-z]{3,}$/.test(b) && !VOCAB.has(um(b)) && !SOLTAS.has(b)) { const s = som(a + b); let m = null; for (const [v, t] of VOCAB) if (NOMES.has(v) && t.length > 3 && Math.abs(t.length - s.length) < 2 && dist(s, t) < 2) { m = v; break; } if (m) { o.push(m); i++; continue; } } o.push(a); } return o; };
  return leComida(colado(seca(txt).match(/\d+[.,]\d+|\d+|[a-z]+|[,;+\n½¼]/g) || []).map(troca).join(' '));
}
// pra busca enquanto escreve: o que começa com a palavra vem primeiro
const TODAS = () => [...COMIDAS.values(), ...RECEITAS.filter(r => ![...COMIDAS.values()].some(c => c.n === r.n)).map(r => ({ r, n: r.n, id: 'r:' + r.id }))].map(c => [c, seca(c.n)]); let cache = null;
export function procura(q, max = 24) { const s = seca(q).trim(); if (!s) return []; cache ||= TODAS(); const sin = new Map(); for (const [k, c] of NOMES) if (!c.preguica && k.split(' ').some(p => p.startsWith(s)) || k.startsWith(s) && !c.preguica) sin.set(c.id, k); return cache.map(([c, n]) => { const i = n.split(/[ -]/).findIndex(p => p.startsWith(s)); return [c, n.startsWith(s) ? 0 : i > 0 ? 1 + i * .1 : sin.has(c.id) ? 2 : n.includes(s) ? 3 : 9, c.r ? .5 : 0]; }).filter(x => x[1] < 9).sort((a, b) => a[1] + a[2] - b[1] - b[2]).slice(0, max).map(x => x[0].r ? daReceita(x[0].r) : x[0]); }
