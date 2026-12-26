# Janta

Marque o que tem na geladeira, ou tire uma foto, e receba três opções de janta com passo a passo e cronômetro.

**Abrir:** https://oveelhafps-bit.github.io/janta/

## O que faz

- Escolhe entre 139 receitas a partir do que a pessoa tem, e troca ingrediente, medida e passo quando falta alguma coisa.
- Reconhece ingredientes em uma foto da geladeira. A imagem é analisada dentro do aparelho.
- Aceita voz ou texto: “tenho ovo, arroz de ontem e queijo”. No iPhone com iOS 27 a voz vira texto dentro do aparelho, porque o reconhecimento do Safari só ouve uma vez.
- Cozinha junto: um passo por vez, cronômetro com campainha, tela acesa e leitura em voz alta.
- Manda o que faltou pra lista de compras, a mesma do [Fala que eu resolvo](https://oveelhafps-bit.github.io/fala-que-eu-resolvo/).
- Instala como aplicativo e funciona sem internet.

Não há servidor, cadastro nem anúncio.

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
| `js/olho.js`, `js/olho-trabalho.js` | Leitura da foto |

Testes do motor: `npm run teste`.

Feito por oveelhagod. Licenças do que foi usado em [LICENCAS.md](LICENCAS.md).
