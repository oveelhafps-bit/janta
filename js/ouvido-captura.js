// Roda junto com o som: junta o que o microfone manda e entrega em pedaços.
registerProcessor('captura', class extends AudioWorkletProcessor {
  constructor() { super(); this.b = new Float32Array(2048); this.n = 0; }
  process([e]) { const c = e[0]; if (c) for (let i = 0; i < c.length; i++) { this.b[this.n++] = c[i]; if (this.n === 2048) { this.port.postMessage(this.b.slice()); this.n = 0; } } return true; }
});
