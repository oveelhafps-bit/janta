# Licenças do que este site usa

| Peça | Autor | Licença |
| --- | --- | --- |
| [Motion](https://motion.dev) 12 | Motion Division | MIT |
| [three.js](https://threejs.org) r188 | three.js authors | MIT |
| [ONNX Runtime Web](https://onnxruntime.ai) 1.31.1 | Microsoft | MIT |
| [TinyCLIP ViT-40M/32](https://github.com/microsoft/Cream/tree/main/TinyCLIP), que lê a foto | Microsoft | MIT, texto em `modelo/LICENCA-TinyCLIP.txt` |
| [FastConformer PT](https://huggingface.co/nvidia/stt_pt_fastconformer_hybrid_large_pc), que transforma voz em texto, exportado pelo [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) | NVIDIA | **CC BY-NC 4.0: só uso sem fins lucrativos** |
| [FrequencyWords](https://github.com/hermitdave/FrequencyWords) e [top-open-subtitles-sentences](https://github.com/orgtre/top-open-subtitles-sentences), base da lista de palavras comuns | hermitdave, orgtre, a partir do OpenSubtitles | CC BY-SA 4.0 e termos do OpenSubtitles |
| [TACO, 4ª edição](https://nepa.unicamp.br/publicacoes/), a tabela brasileira de composição de alimentos, usada nas calorias | Nepa, Unicamp | uso permitido com a fonte citada |
| [Gabarito](https://github.com/naipefoundry/gabarito) | Naipe Foundry | SIL Open Font License 1.1 |
| [Yesteryear](https://fonts.google.com/specimen/Yesteryear), nas letras cromadas da porta | Astigmatic | SIL Open Font License 1.1 |

Os arquivos em `vendor/` são cópias reduzidas, com os avisos originais. O modelo de imagem teve os pesos convertidos para 8 bits para baixar mais rápido.

O modelo de voz foi alterado aqui: pesos arredondados, tabela de posições cortada para 40 segundos e arquivo dividido em partes. `modelo/ouvido-frases-a.json` é derivado das listas acima e segue a CC BY-SA 4.0. Para usar este site com fins lucrativos, é preciso trocar o modelo de voz ou licenciar com a NVIDIA.
