# Janta

Marque o que tem na geladeira, ou tire uma foto, e receba três opções de janta com passo a passo e cronômetro.

**Abrir:** https://oveelhafps-bit.github.io/janta/

## O que faz

- Escolhe entre 221 receitas, mais da metade leves, a partir do que a pessoa tem, e troca ingrediente, medida e passo quando falta alguma coisa.
- Reconhece ingredientes em uma foto da geladeira. A imagem é analisada dentro do aparelho.
- Aceita voz ou texto: “tenho ovo, arroz de ontem e queijo”. No iPhone com iOS 27 a voz vira texto dentro do aparelho, porque o reconhecimento do Safari só ouve uma vez.
- Cozinha junto: um passo por vez, cronômetro com campainha, tela acesa e leitura em voz alta.
- Tem um modo fitness: calorias, proteína, carboidrato e gordura de todas as receitas e de 250 comidas do dia a dia, diário por refeição (escrito, falado ou a um toque), meta com piso de segurança, água com lembrete no calendário do celular, peso, nove treinos em casa com boneco animado e resumo da semana.
- Monta o cardápio do dia dentro da meta (café, almoço, lanche e janta), com troca de um prato só, sem carne, rápido, em volta do que já foi comido hoje, e a lista de compras de sete dias pra uma a oito pessoas.
- Tem um livro com todas as receitas, com busca e filtros que se somam.
- Manda o que faltou pra lista de compras, a mesma do [Fala que eu resolvo](https://oveelhafps-bit.github.io/fala-que-eu-resolvo/).
- Instala como aplicativo e funciona sem internet.

Não há servidor, cadastro nem anúncio. O diário fica só no aparelho.

## Por dentro

Site estático, sem etapa de montagem: é só publicar a pasta.

| Arquivo | O que é |
| --- | --- |
| `js/receitas.js` | Ingredientes e receitas |
| `js/pratos.js` | Desenha cada prato pronto e a panela de cada passo, com os ingredientes da pessoa |
| `js/motor.js` | Escolhe as jantas, acerta as medidas e entende o texto |
| `js/geladeira.js` | A cozinha em 3D |
| `js/cena.js` | Câmera, porta, pinguim e comida caindo |
| `js/escolha.js`, `js/opcoes.js`, `js/receita.js`, `js/cozinhar.js` | As telas |
| `js/fit.js`, `js/comer.js`, `js/corpo.js` | O dia fitness, a folha de anotar comida e a meta |
| `js/nutri.js`, `js/comidas.js`, `js/meta.js`, `js/diario.js` | Calorias das receitas, comidas de fora e leitor de frases, conta da meta e o que fica guardado |
| `js/plano.js`, `js/cardapio.js` | A conta do cardápio do dia e a bandeja |
| `js/livro.js` | Todas as receitas, com busca e filtros |
| `js/agua.js`, `js/gole.js`, `agua/` | A água do dia e o lembrete. `agua/monta.py` gera os arquivos de calendário |
| `js/treino.js`, `js/boneco.js` | Os nove treinos e o boneco, que é um esqueleto com ângulos |
| `js/olho.js`, `js/olho-trabalho.js` | Leitura da foto |

Testes do motor: `npm run teste`.

Feito por oveelhagod. Licenças do que foi usado em [LICENCAS.md](LICENCAS.md).
