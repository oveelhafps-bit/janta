// A conta da meta do dia. Fórmula de Mifflin e St Jeor pro gasto parado, vezes o quanto a pessoa se mexe.
// Nunca passa de um corte pequeno, tem piso, e não dá meta pra menor de idade, grávida ou quem está em tratamento.
const RITMO = [1.2, 1.375, 1.55, 1.725];
export const imc = p => p.peso / (p.altura / 100) ** 2;
export function calcula(p) {
  if (!p) return null; const h = p.sexo === 'h', tmb = 10 * p.peso + 6.25 * p.altura - 5 * p.idade + (h ? 5 : -161), gasto = tmb * RITMO[p.ritmo], m = imc(p);
  if (p.idade < 18) return { sem: 'menor', gasto }; if (p.cuidado) return { sem: 'cuidado', gasto };
  let alvo = p.alvo, por = ''; if (alvo === 'perder' && m < 18.5) { alvo = 'manter'; por = 'abaixo'; } else if (alvo === 'perder' && m < 20) por = 'perto';
  const corte = Math.min(500, gasto * (por === 'perto' ? .08 : .15)), piso = Math.max(tmb * 1.1, h ? 1600 : 1300); let k = alvo === 'perder' ? gasto - corte : alvo === 'ganhar' ? gasto + Math.min(300, gasto * .1) : gasto;
  if (alvo === 'perder' && k < piso) { k = Math.min(Math.max(piso, k), Math.max(gasto, piso)); por ||= 'piso'; } k = Math.round(Math.max(k, h ? 1500 : 1200) / 50) * 50;
  // proteína pelo peso; quando o peso está bem acima, pela altura
  const ref = m > 30 ? 25 * (p.altura / 100) ** 2 : p.peso, prot = Math.round(Math.min(ref * (alvo === 'manter' ? 1.2 : 1.6), k * .35 / 4) / 5) * 5, gord = Math.round(k * .28 / 9 / 5) * 5, carb = Math.round((k - prot * 4 - gord * 9) / 4 / 5) * 5;
  return { k, p: prot, c: carb, g: gord, agua: Math.round(Math.min(3500, Math.max(1500, p.peso * 35)) / 250) * 250, gasto: Math.round(gasto / 10) * 10, alvo, por };
}
// gasto de um exercício: MET vezes peso vezes horas
export const queima = (met, min, peso = 70) => Math.round(met * peso * min / 60 / 5) * 5;
