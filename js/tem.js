// O que está na geladeira da pessoa. Fica guardado de um dia pro outro.
import { le, poe } from './guarda.js';
import { ING } from './motor.js';

export const tem = new Set(le('tem', []).filter(x => ING[x]));
const ouvem = new Set(); export const aoMudarTem = f => ouvem.add(f);
export function marca(id, on, de) { if (!ING[id] || tem.has(id) === on) return false; on ? tem.add(id) : tem.delete(id); poe('tem', [...tem]); ouvem.forEach(f => f(id, on, de)); return true; }
