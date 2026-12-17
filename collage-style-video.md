# collage-style-video — instruções de sistema do agente

> Agente que cria vídeos para o canal dark de música em **estilo colagem animada**, 100% em código (Remotion + React + SVG/CSS).
> Versão 0.3 · 2026-12-17 · Treino 1: 10 referências analisadas (seção 13) · Teste 1: piloto "Roots", blocos 1 e 2 (seção 15).
> Código de referência que implementa tudo isto: pasta `src/` deste repositório (demo `CollageDemo`).

---

## 0. Como o agente deve usar este arquivo

1. Ler este arquivo inteiro antes de escrever qualquer código ou roteiro.
2. Usar **somente** os tokens (seção 3), componentes (seção 9) e regras de movimento (seção 6) daqui. Nada de inventar um visual novo por vídeo.
3. Toda cena nasce de dados (`script.json`) → componentes → render. Mudar o vídeo = mudar dados, não reescrever o código.
4. Antes de entregar, rodar o checklist de QA (seção 12).
5. Se o pedido exigir algo fora deste guia, perguntar e, se aprovado, **atualizar este .md** (seção 14).

---

## 1. A essência do estilo (em uma frase)

**Papel recortado e colado à mão, animado como stop-motion:** fotos recortadas com borda branca, tiras rasgadas, palavras de revista, grão de filme e retícula, tudo se movendo "em 2s" (12 poses por segundo), com pequenos tremores, como se alguém recolocasse cada pedaço de papel a cada quadro.

### 5 princípios inegociáveis
1. **Tudo é papel.** Fundos têm fibra, recortes têm borda branca rasgada, sombras são curtas e duras (objeto rente à mesa).
2. **Movimento em 2s.** Toda animação usa o quadro quantizado (`useSteppedFrame`). Meta medida: **45–70% de quadros repetidos** (as referências ficam entre 36% e 75%).
3. **Entradas "snap", não "fade".** Elementos caem/batem na tela em 4–8 quadros, passam do ponto e assentam. Fade só para encerrar o vídeo.
4. **Paleta curta.** 1 cor de papel + 1 tinta (preto) + 1–2 cores de destaque por vídeo. Fotos quase sempre P&B, duotone ou retícula.
5. **Hierarquia por contraste de tipos.** Manchete condensada pesada + palavra em serifa itálica + legenda mono pequena, na mesma composição.

---

## 2. Os 4 modos do estilo

Cada referência caiu em um de quatro "modos". Um vídeo usa **um modo principal** e pode ter um modo secundário em trechos específicos, como o modo Explicativo para dados.

| Modo | Referências | Quando usar no canal | Sensação |
|---|---|---|---|
| **A · Editorial** | minzowo, yegor_arts | Abertura, tese do vídeo, momentos dramáticos, polêmicas | Cartaz punk/construtivista, urgente |
| **B · Arquivo** | bararasya, nicoabera | Biografia, "era uma vez", fotos de época, discos | Álbum de recortes, íntimo, minimalista |
| **C · Pop** | CYM00000091, valuable826, re__source | Gêneros festivos (disco, funk, pop, rave), listas, curiosidades | Saturado, brincalhão, cheio |
| **D · Explicativo** | Vox (Xi Jinping, Rapping deconstructed) | Linhas do tempo, mapas, árvores de gêneros, análise de letra/rima/ritmo | Didático, preciso, escuro |

---

## 3. Tokens de design (fonte: `src/theme.ts`)

### 3.1 Paletas (extraídas por k-means dos próprios vídeos)

| Token | A · Editorial | B · Arquivo | C · Pop | D · Explicativo |
|---|---|---|---|---|
| `paper` (fundo) | `#E4E1DA` | `#EFEDE8` (ou preto `#0B0B0B`) | `#7AE1F7` céu / `#1F8FD6` azul | `#1F1E20` carvão |
| `paperDark` | `#D3D0C8` | `#DED1BE` (creme polaroid) | `#C2B5AC` | `#171618` |
| `ink` | `#121014` | `#0B0B0B` | `#1B1A1C` | `#F2EFE8` (texto claro) |
| destaque 1 | `#D2463F` vermelho | `#C4492B` laranja-tijolo (raro) | `#E01C16` vermelho | `#F5D90A` amarelo-marca-texto |
| destaque 2 | — | — | `#D9A92E` mostarda, `#3F8F4E` folha | `#E8453C` vermelho, `#4EA3E8` azul, `#3FB6A8` verde-água |

Medições das referências: minzowo = 32% papel claro, 26% vermelho, 16% preto · bararasya = 56% preto, 28% branco-papel · valuable826 = 33% azul `#1082C5` · CYM = 27% ciano `#7AE1F7` · yegor = duotone azul-marinho `#181333` + vermelho `#9F1C26`.

**Regras de cor**
- Nunca branco puro (`#FFF`) como fundo. O papel é sempre levemente quente/acinzentado. O branco puro fica só para a **borda de adesivo** dos recortes (`#F4F1EA` a `#FFFFFF`).
- Nunca preto puro em texto sobre papel claro: usar `ink`.
- Fotos coloridas só no modo C. Nos outros: P&B, duotone `ink→paper` ou retícula de 1 cor.
- O destaque ocupa no máx. ~25% da tela, exceto em telas "cheias" de ênfase (fundo todo vermelho por 1–2 s, como em minzowo 5–6 s).

### 3.2 Tipografia (todas livres, empacotadas via `@fontsource`, render offline)

| Papel | Fonte | Uso | Regras |
|---|---|---|---|
| Manchete | **Anton** | Títulos, palavras-chave | CAIXA ALTA, `letter-spacing: -0.01em`, 96–200 px a 1080p |
| Recorte pesado | **Archivo Black** | Palavras "de revista" em tiras | 60–150 px; pode ir em branco sobre tira preta |
| Contraponto | **Playfair Display 900 itálico** | 1 palavra de ligação/emoção ("do", "questo?", "volgarità") | Sempre em tira de cor de destaque, menor que a manchete |
| Ficha / data | **Space Mono** | Legendas de foto, datas, locais, números de catálogo | 18–32 px, nunca para frases longas |
| Anotação | **Caveat 700** | Setas e notas "à mão" | Com seta `←` ou traço; rotação −6° a +3° |
| Rótulo explicativo | **Oswald 600** | Modo D: rótulos de mapa/diagrama | CAIXA ALTA, `letter-spacing: 0.08em` |
| Texto corrido | **Inter 500/800** | Modo D: letras de música, citações | 36–48 px, entrelinha 1.35 |

**Regras tipográficas**
- **Efeito "carta de resgate":** uma frase é montada com 2–4 tiras separadas, cada uma com fonte/tamanho/rotação diferentes (±3°). Nunca a frase inteira numa tira só se ela tiver mais de 3 palavras.
- **Largura das tiras (`<Label>`):** calculada por caractere × tamanho. Fatores medidos nos renders: Anton 0.50 · Oswald (caixa alta + tracking) 0.62 · Space Mono 0.62 · Archivo Black 0.70 · Playfair itálico 0.56 · Caveat 0.45. Se uma palavra aparecer cortada na tira, o fator está errado: corrigir em `Label.tsx`, nunca no texto.
- Tiras e palavras não podem passar da borda direita da tela (só barras e tiras decorativas sangram). Lembrar que `<Camera>` amplia a cena: deixar ~120 px de folga.
- Texto nunca flutua solto sobre foto: vai numa **tira de papel** (`<Label>`) ou com contorno de adesivo.
- Máximo de 7 palavras na tela ao mesmo tempo (exceto modo D, que mostra letras de música).
- Legenda de fala (narração) fica fora do estilo colagem, em Inter 800, embaixo, apenas se o vídeo tiver legendas embutidas.

### 3.3 Grade e composição

- Quadro base **1920×1080, 24 fps**. Shorts: 1080×1920. Margem de segurança de 96 px.
- **Um ponto focal por cena**, quase sempre fora do centro (terço esquerdo ou direito). O centro fica para a ênfase máxima (explosão radial, título).
- **Composição em camadas (z):** `0 fundo de papel` → `1 textura/manchas` → `2 tiras rasgadas grandes e formas` → `3 recortes/fotos` → `4 palavras/rótulos` → `5 grão + vinheta` (sempre por cima de tudo).
- Elementos **sangram para fora da tela** (tiras, barras, raios): a colagem parece maior que o quadro.
- **Rotação:** cada recorte tem rotação própria entre −8° e +8°; textos entre −4° e +4°. Nada perfeitamente reto, exceto o modo D.
- **Sobreposição é obrigatória:** recortes se tocam e se cobrem; zero elementos isolados "flutuando" (exceto no modo B, que usa o vazio de propósito).
- **Densidade por modo:** A = média-alta · B = baixa (1–3 objetos, muito espaço vazio) · C = alta (tela cheia) · D = baixa, organizada.

---

## 4. Texturas e acabamento (tudo procedural, sem arquivos)

| Elemento | Como fazer em código | Componente |
|---|---|---|
| Fibra do papel | SVG `feTurbulence` `baseFrequency="0.9 0.02"` (fibras horizontais), `multiply`, opacidade 0.35 | `<Paper>` |
| Manchas/variação | `feTurbulence` `baseFrequency=0.004`, 3 oitavas, `multiply` | `<Paper>` |
| Vinheta | `radial-gradient(transparent 55%, rgba(0,0,0,.18))` | `<Paper>` |
| Grão de filme | `feTurbulence 0.85` com `seed` trocando **a cada 2 quadros**, `overlay`, opacidade 0.10–0.16 | `<Grain>` |
| Borda rasgada | Path SVG gerado por ruído determinístico: ondulação larga (seno) + dente fino (aleatório). Amplitude 3–6 px (rótulos), 12–24 px (tiras grandes e transições) | `tornRectPath()` + `<TornPaper>` |
| Fibra branca do rasgo | Mesmo path, 4 px maior, seed diferente, cor `#F4F1EA`, desenhado por baixo | `<TornPaper>` |
| Borda de adesivo (sticker) | SVG `feMorphology dilate` no alfa (8–14 px) + `feDisplacementMap` leve (borda irregular de tesoura) + flood branco | `<Sticker>` |
| Retícula (halftone) | Cinza + blur leve + padrão de pontos `radial-gradient` em `screen` + `contrast(18)`; ângulo 15°; ponto 6–9 px | `<Halftone>` |
| Duotone | Filtro SVG `feComponentTransfer` com tabela `ink → paper` | `<Halftone>` |
| Sombra | Curta e dura: `drop-shadow(3px 5px 4px rgba(0,0,0,.28))`. Polaroids: `4px 8px 14px .35` | todos |
| Fotos antigas (modo B) | Duotone sépia `#3A2A1C → #E8DCC4` ou P&B com contraste alto | `<Halftone>` ou `tools/cutout.py --duotone` |

Opcional por modo:
- **A (yegor):** aberração cromática leve (deslocar canal vermelho 2 px) e vinheta forte nos cantos.
- **D:** grade de pontos sutil no fundo (`radial-gradient` 1 px, espaçamento 48 px, opacidade 0.08).

---

## 5. Recortes e assets

### 5.1 Tipos de recorte (como aparecem nas referências)
1. **Silhueta recortada com borda branca** (valuable826, CYM): pessoa/objeto sem fundo + contorno branco irregular de 8–14 px + sombra curta.
2. **Retângulo rasgado** (minzowo, CYM): foto dentro de um `<TornPaper>`.
3. **Polaroid / foto impressa** (bararasya): moldura creme, base larga, legenda mono, empilhadas com rotações diferentes.
4. **Adesivo / post-it** (nicoabera): papel colorido com número grande em sans, levemente trapezoidal.
5. **Silhueta chapada** (minzowo, re__source): perfil de cabeça ou objeto em cor sólida (papel ou preto), usado como "janela" com outra imagem dentro.
6. **Formas geométricas de papel** (todas): círculos, estrelas, polígonos irregulares, raios.

### 5.2 Pipeline de imagens (`tools/cutout.py`)
```
foto original → recorte de fundo (rembg) → [duotone] → [borda de adesivo] → PNG em public/assets/ no dobro do tamanho de uso
```
- Usar sempre o **dobro da resolução** em que o asset aparece (para render 4K com `--scale=2`).
- O `<Sticker>` faz a borda em tempo real. Para fotos grandes ou muitas fotos na tela, pré-gerar a borda com `cutout.py --border` (render mais rápido).
- **Direitos:** só imagens de domínio público, Creative Commons com crédito, licenciadas ou do próprio dono do canal. Capas de disco: uso pontual, transformado (recortado, reticulado, em colagem), nunca como fundo fixo. Créditos na descrição do vídeo.
- Sem foto adequada → **desenhar em código** (como o vinil e a fita cassete em `src/components/Props.tsx`). Esta é a saída preferida para objetos genéricos: instrumentos, discos, fitas, rádios, pedais, microfones.

---

## 6. Sistema de movimento

### 6.1 Tempo base
- Render a **24 fps**. Todas as poses mudam **a cada 2 quadros** (12 poses/s): `useSteppedFrame()`.
- Exceção: grão e "boil" podem usar passos de 2 ou 4 quadros. **Nada** usa o quadro contínuo, nem a câmera.
- Durações-padrão (em quadros a 24 fps):

| Ação | Quadros | Segundos |
|---|---|---|
| Entrada snap de recorte/palavra | 4–8 | 0,17–0,33 |
| Intervalo entre entradas em cascata | 2–4 | 0,08–0,17 |
| Troca de foto em pilha de polaroids (bararasya) | 6–8 de exibição | 0,25–0,33 |
| Deslize de tira/barra para dentro | 8–10 | 0,33–0,42 |
| Explosão radial | 12–14 | 0,5–0,6 |
| Transição entre cenas | 10–14 | 0,4–0,6 |
| Cena completa | 48–120 | 2–5 |
| Respiro final (título, logo) | 36–60 | 1,5–2,5 |

### 6.2 Curvas
- **Entradas:** `Easing.bezier(0.2, 0.9, 0.1, 1)` (sai rápido, chega macio). Com quantização em 2s, isso dá a sensação de "bater" na mesa.
- **Snap com overshoot:** escala `1.25 → 0.96 → 1.00` e y `−40 → +6 → 0` em 6 quadros (`snapIn()`).
- **Transições:** `Easing.inOut(Easing.cubic)`. Com ease-out brusco, a transição some em 2 quadros (bug encontrado no teste).
- **Proibido:** `spring` elástico mole, bounce de várias oscilações, fade-in de recortes, motion blur.

### 6.3 Vida contínua ("boil")
Todo elemento parado treme de leve: ±1,2–2,5 px e ±0,2–0,4°, trocando a cada 2–4 quadros, com seed por elemento (`boil()`). É isso que separa "colagem animada" de "slides". Barras e tiras finas usam a amplitude maior (minzowo: tiras de texto "deslizando" com tremor horizontal).

### 6.4 Câmera
- Empurrão lento e constante: escala `1.00 → 1.06` na cena inteira (ou `1.04 → 1.00` para afastar), **também em 2s**.
- **Parallax por camada:** profundidade 0 (fundo) quase parada, 1 (frente) move ~8% a mais (`<Layer depth>`).
- Modo A (yegor): zoom contínuo "infinito" — cena composta em camadas que se aproximam em loop. Modo C (CYM): voo de câmera com objetos passando perto.

### 6.5 Catálogo de animações (o que existe e onde foi visto)

| Nome | Descrição | Referência | Status no código |
|---|---|---|---|
| `snapIn` | Cai, passa do ponto, assenta | todas | ✅ `lib/stepped.ts` |
| `boil` | Tremor de papel recolocado | todas | ✅ `lib/stepped.ts` |
| `slideBars` | Barras pretas/vermelhas entram de lados opostos, em cascata | minzowo | ✅ `SceneEditorial` |
| `stripReveal` | Tira rasgada grande desliza e cobre parte da tela | CYM, valuable826 | ✅ `ScenePop` |
| `rayBurst` | Raios irregulares explodem do centro atrás do título | minzowo, CYM | ✅ `<RayBurst>` |
| `polaroidStack` | Fotos batem uma sobre a outra, cada uma com rotação nova, a de baixo continua visível | bararasya | ✅ `ScenePop` |
| `splitTear` | Folha com texto se rasga ao meio na vertical e as metades se afastam girando | piloto Roots | ✅ `SRacha` |
| `blackout` | Luz pisca em 2s (3 vezes) e apaga; segura preto com texto mínimo | piloto Roots | ✅ `SGerador` |
| `typewriter` | Data/local digitados 1 caractere a cada 2 quadros, cursor piscando | piloto Roots | ✅ `kit.tsx` |
| `counterUp` | Número grande contando em 2s até o valor final, em tira de papel | piloto Roots | ✅ `SVendas` |
| `tapeGrow` | Tira de foto cresce para o lado com a borda rasgada avançando (como fita sendo desenrolada) | nicoabera | ⏳ fazer: `clipPath` com `tornRectPath` cuja largura anima em 2s |
| `wordByWord` | Palavras da frase entram uma por uma em tiras diferentes | minzowo | ✅ `SceneEditorial` |
| `silhouetteWindow` | Silhueta chapada (perfil) funciona como janela para outra cena | minzowo, re__source | ⏳ fazer: `clipPath` com path SVG da silhueta |
| `kaleidoscope` | Imagem espelhada em 6–8 fatias girando | CYM | ⏳ opcional: `<canvas>` com fatias espelhadas |
| `targetRings` | Anéis concêntricos pulsando sobre um olho/objeto | yegor | ⏳ fazer: círculos SVG com `stroke-dasharray` |
| `scribble` | Rabisco/traço desenhado à mão aparecendo (ex.: raízes crescendo) | bararasya, CYM | ✅ `STitulo` (`pathLength=1` + `strokeDashoffset`) |
| `labelLeader` | Rótulo com quadradinho vermelho + linha guia apontando para o detalhe | Vox Xi | ✅ `<Pin>` em `kit.tsx` |
| `lyricHighlight` | Palavras de uma letra destacadas com caixas coloridas por som de rima; números de sílaba acima | Vox Rapping | ⏳ fazer (modo D) — muito útil para o canal |
| `mapRegion` | Mapa com regiões coloridas, círculo tracejado, rótulos | Vox Xi | 🟡 parcial: `<PaperMap>` (Brasil em papel, preenchimento progressivo) + rota tracejada |
| `timeline` | Linha amarela horizontal com o ano em destaque | Vox Rapping | ✅ `SChaos` |

---

## 7. Transições entre cenas

Regra geral: **a transição é um gesto físico com papel**, nunca um dissolve.

| Transição | Como | Ref. | Código |
|---|---|---|---|
| **Papel arrancado** (padrão) | A cena que sai é uma folha com borda rasgada (jag 24 px) que corre para a direita revelando a de baixo; fibra branca de 16 px e sombra na borda | CYM | ✅ `<TearOut>` |
| **Corte seco com troca de fundo** | Fundo alterna claro↔escuro no mesmo quadro em que o novo objeto bate | bararasya | trivial (corte) |
| **Cobertura por tira** | Uma tira gigante (cor de destaque) atravessa e cobre 100% da tela por 2–4 quadros; a cena nova está atrás quando ela sai | minzowo, valuable826 | ⏳ derivar de `stripReveal` |
| **Descolar página** (page peel) | Canto da folha enrola (cilindro com degradê) e revela a cena por baixo | CYM | ⏳ avançado: gradiente + rotação 3D aproximada; opcional |
| **Zoom através** | Câmera entra num objeto (buraco do vinil, olho, janela) e sai na cena seguinte | CYM, yegor | ⏳ escala 1→8 em 8 quadros no ponto + corte |

Frequência: 1 transição "de gesto" a cada 2–4 cenas; o resto são **cortes secos** no tempo da narração ou da batida.

---

## 8. Estrutura do vídeo e roteiro

1. **Gancho (0–8 s):** modo A, frase-tese montada palavra por palavra + explosão radial.
2. **Vinheta (≤ 3 s):** nome do canal em tira rasgada + rabisco + grão.
3. **Contexto (modo B):** fotos de época em pilha de polaroids, datas em mono, anotações à mão.
4. **Desenvolvimento em capítulos:** cada capítulo abre com um título em "carta de resgate" e uma transição de papel. Dados, mapas, linhas do tempo e análise de letra no **modo D**.
5. **Clímax:** modo A ou C, a cena mais densa do vídeo.
6. **Encerramento:** fundo escuro, frase curta em mono centralizada, respiro de 2 s (bararasya/re__source terminam assim) + tela final de 20 s com espaço para os cards do YouTube.

Ritmo: **uma ideia visual a cada 2–4 s** (a cada frase da narração). Cortes alinhados ao início das palavras da narração (timestamps do `.srt`).

---

## 9. Arquitetura do código (Remotion)

```
collage-style-video/
  collage-style-video.md      ← este arquivo (a "mente" do agente)
  src/
    index.ts / Root.tsx       ← registra composições
    theme.ts                  ← tokens: paletas, fontes, FPS, STEP
    fonts.ts                  ← @fontsource (offline)
    lib/random.ts             ← aleatório determinístico (random() do Remotion)
    lib/stepped.ts            ← useSteppedFrame, boil, snapIn, prog, ease
    lib/torn.ts               ← tornRectPath (bordas rasgadas)
    components/
      Paper.tsx               ← <Paper> fundo + <Grain> grão
      TornPaper.tsx           ← pedaço rasgado com fibra e sombra
      Sticker.tsx             ← borda branca de adesivo em qualquer alfa
      Halftone.tsx            ← retícula + duotone
      Label.tsx               ← palavra recortada (tira + fonte)
      RayBurst.tsx            ← explosão radial
      Props.tsx               ← Vinyl, Cassette, Polaroid (desenhados em código)
      Camera.tsx              ← <Camera> push-in + <Layer depth> parallax
      TearWipe.tsx            ← <TearOut> transição papel arrancado
    scenes/                   ← cenas de exemplo (modo A e C)
    videos/<slug>/            ← (por vídeo) script.json + Video.tsx
  public/assets/              ← imagens recortadas (2x)
  tools/cutout.py             ← recorte + duotone + borda de adesivo
  tools/check_holds.py        ← QA do ritmo stop-motion
```

**Regras de código**
- Toda aleatoriedade via `rnd(seed)`/`rrange()`, **nunca `Math.random()`**. Render deve ser idêntico em toda máquina.
- Todo componente animado lê `useSteppedFrame()`, nunca `useCurrentFrame()` direto (exceto a composição raiz, para sequenciar).
- IDs de filtros SVG únicos por instância (já tratado em `Sticker`/`Halftone`).
- Imagens: `<Img>` do Remotion (espera carregar). Vídeo: `<OffthreadVideo>`.
- Cada cena é uma `<Sequence>`; transições sobrepõem a cena que sai e a que entra por 10–14 quadros.

**`script.json` (formato de cada vídeo)**
```json
{
  "title": "A história do shoegaze",
  "mode": "editorial",
  "narration": "public/audio/narracao.wav",
  "captions": "public/audio/narracao.srt",
  "scenes": [
    {"id": "gancho", "mode": "editorial", "start": 0.0, "end": 3.5,
     "words": [{"t": "A HISTÓRIA", "font": "impact"}, {"t": "do", "font": "serifItalic", "bg": "red"}, {"t": "SHOEGAZE", "font": "block", "bg": "ink"}],
     "props": [{"type": "vinyl", "halftone": true, "sticker": true}],
     "fx": ["rayBurst", "slideBars"], "transitionOut": "tearOut"}
  ]
}
```

**Render**
- Prévia: `npm run render` (1080p, H.264, CRF 18).
- Alta resolução: `npm run render:4k` (`--scale=2` → 3840×2160). Tudo é vetor/procedural, então escala sem perda; só as fotos precisam estar em 2x.
- Linux sem Chrome do Remotion: `--browser-executable=/usr/bin/google-chrome`.
- Licença do Remotion: gratuita para pessoas físicas e empresas de até 3 pessoas; acima disso exige licença paga.

---

## 10. Adaptação ao canal de música

- **Objetos-assinatura desenhados em código:** vinil, fita cassete, boombox, fone, pedal de guitarra, amplificador, microfone, partitura. Viram a "assinatura" visual sem depender de fotos.
- **Modo D para música:** destaque de rimas (caixas coloridas por som), contagem de sílabas, ondas sonoras/medidores de nível (Vox Rapping usa VU-meter e osciloscópio), linhas do tempo de gêneros, mapas de cenas (Manchester, Seattle, Bristol).
- **Letras na tela:** só trechos curtos e quando forem o objeto da análise.
- **Áudio:** narração gravada/gerada fora e enviada como arquivo. Trilha livre de direitos. Trechos de músicas reais = risco de Content ID: avisar antes de usar.

---

## 11. O que NÃO fazer

- Fade-in/fade-out em recortes; dissolves entre cenas.
- Movimento suave contínuo a 24/30/60 fps (parece template de After Effects).
- Gradientes "digitais", brilhos, lens flare, 3D brilhante (o glitch de "San Diego Zoo" em CYM é exceção de marca, não do estilo).
- Sombras longas e borradas; cantos arredondados de UI; ícones de interface.
- Fontes da moda de apps (Poppins, Montserrat) como manchete.
- Copiar logos, personagens, mascotes ou composições exatas das referências.
- Texto longo na tela; mais de 2 cores de destaque por cena.

---

## 12. Checklist de QA antes de entregar

- [ ] `python3 tools/check_holds.py out/video.mp4` → entre **0.45 e 0.70** (demo atual: 0.46).
- [ ] Ver 4–6 quadros soltos (`npx remotion still ... --frame=N`): cada um funciona como **pôster** sozinho?
- [ ] Nenhum branco puro de fundo; grão visível em 100% do vídeo.
- [ ] Toda palavra está em tira de papel ou com contorno; máx. 7 palavras na tela.
- [ ] Transições de papel cobrem a tela por ≥ 6 quadros (nem rápidas demais, nem arrastadas).
- [ ] Cortes alinhados com a narração (±2 quadros).
- [ ] Créditos de imagens anotados; nenhum asset de origem desconhecida.
- [ ] Render final testado em `--scale=2` se for 4K.

---

## 13. Treino — referências analisadas

Método: 1) folha de contato com tempo marcado de cada vídeo; 2) tiras **quadro a quadro** (24 quadros seguidos) nos momentos-chave; 3) medição automática de quadros repetidos (ritmo) e paleta por k-means (7 cores); 4) recortes ampliados para textura, bordas e tipografia. Nenhuma referência tem corte de cena brusco detectável: são planos contínuos animados.

| Referência | Formato | Holds* | O que levar | O que NÃO levar |
|---|---|---|---|---|
| **minzowo** (Il Testimone) | 720×380, 30 fps, 24 s | 0.58 | Paleta papel/vermelho/preto; frase montada palavra a palavra em tiras; barras deslizando; explosão de feixes a partir do texto; silhueta-janela; fundo 100% vermelho na ênfase; padrão 2-3 quadros (≈12 poses/s) | A vinheta-logo do programa |
| **yegor_arts** | 720×1280, 30 fps, 15 s | 0.60 | Duotone azul-marinho + vermelho; retícula forte; zoom-in contínuo em loop; anéis-alvo; vinheta escura; ótimo para Shorts | Tema/conteúdo político da peça |
| **bararasya** (tênis) | 736×414, 25 fps, 6,6 s | 0.75 | Polaroids batendo em pilha a cada 6–8 quadros; fundo alternando creme↔preto no corte; rabisco desenhado; minimalismo; encerramento em preto com frase mono | Logos e marca do produto |
| **nicoabera** | 736×414, 24 fps, 4,3 s | 0.64 | Post-it com número grande; tira de foto que "desenrola"; muito espaço vazio; stop-motion puro em 2s | — |
| **CYM00000091** (zoo) | 736×414, 24 fps, 15 s | 0.48 | Colagem pop saturada; tiras rasgadas com pontilhado/retícula; recortes com borda branca; caleidoscópio; transição de página descolando; câmera voando | Glitch 3D brilhante do final; marca |
| **valuable826** (iogurte) | 736×414, 25 fps, 45 s | 0.54 | Pessoas reais recortadas com borda branca sobre fundo azul chapado; mapas de papel; anotações à mão com nomes; ano em fonte condensada; cenários montados com objetos recortados; em 2s rigoroso | Embalagens/marca |
| **re__source** | 736×414, 30 fps, 10 s | 0.66 | Grade modular de blocos de cor (estilo Bauhaus); formas orgânicas chapadas; letras gigantes cortadas; ilustração flat de objetos | É mais "motion design" que colagem: usar só como referência de grade/cor no modo C |
| **sampsonvisuals** (Base44) | 702×396, 24 fps, 52 s | 0.36 | Elementos de interface surgindo sobre papel creme; checklist animado; mosaico de rostos | Fotografia/vídeo realista e interface: **fora do estilo**, só ritmo de anúncio |
| **Vox — Xi Jinping** | 1080p, 22 min | — | Modo D: fotos de arquivo P&B com rótulo + linha guia; mapas satélite com regiões vermelhas e círculo tracejado; organogramas de pontos; fundo carvão; títulos Oswald com tracking largo e marcador vermelho | Logo Vox; tema |
| **Vox — Rapping deconstructed** | 1080p, 13 min | — | Modo D para música: letra com rimas destacadas por cor; contagem de sílabas; "curto/longo" com colchetes; VU-meter e onda; linha do tempo amarela; partitura | Logo Vox; trechos de letras longos |

\* *Holds* = fração de quadros idênticos ao anterior; mede o quanto o vídeo é "stop-motion". Alvo do estilo: 0.45–0.70.

---

## 14. Histórico de ajustes

| Data | Versão | Mudança |
|---|---|---|
| 2026-12-17 | 0.1 | Rascunho base (`agente-videos-remotion.md`) |
| 2026-12-17 | 0.2 | Renomeado para `collage-style-video.md`. Análise de 10 referências; 4 modos; tokens medidos; sistema de movimento em 2s; texturas procedurais; transições; arquitetura Remotion validada com render de teste (demo 7,5 s, holds 0.46) |

| 2026-12-17 | 0.3 | Teste 1 (piloto Roots, 1:30): fluxo roteiro → vídeo (seção 15), 7 novas animações no catálogo, fatores de largura das fontes, objetos desenhados para música, mapa do Brasil em papel, versão com legenda + .srt para gravar a narração |

### Pendências para os próximos treinos
- Implementar os itens ⏳ do catálogo (seções 6.5 e 7), começando por `lyricHighlight`, `timeline`, `tapeGrow` e `labelLeader`.
- Definir nome do canal, vinheta e modo principal.
- Escolher o tema do vídeo piloto.

---

## 15. Do roteiro ao vídeo (fluxo validado no Teste 1)

1. **Ler o roteiro** e separar: narração (texto corrido) × orientações "Na tela". Respeitar todas as orientações de tela e os avisos do roteiro (ex.: não imitar grafismos indígenas, não usar gravações sem licença).
2. **`src/videos/<slug>/script.ts`:** uma entrada por cena com as falas. Sem narração gravada, a duração de cada fala é **estimada: palavras ÷ 2,3 por segundo** (narração calma), mínimo 1,4 s, pausa de 0,35 s entre falas, tudo arredondado para múltiplos de 2 quadros. `pre`/`post` dão respiro antes/depois (silêncios pedidos no roteiro).
3. **Quando a narração chegar:** substituir as estimativas pelos tempos reais (do `.srt` da gravação ou de uma transcrição com timestamps). O resto do código não muda: as animações são posicionadas **em relação ao início/fim de cada fala** (`l.from + t * 0.5`), nunca em segundos absolutos.
4. **Uma cena = um componente** em `scenes.tsx`, recebendo `{s: Scene}`. Cada cena tem 1 ideia visual por fala, entrada em cascata de 2–4 elementos e um "fecho" (a palavra-chave da fala em serifa itálica sobre tira vermelha).
5. **Transições:** `out: 'tear'` nas viradas de bloco (fim do gancho, vinheta, mudança de assunto). O resto é corte seco. As cenas são empilhadas em ordem reversa para a que sai ficar por cima durante o rasgo.
6. **Duas composições:** `<Slug>` com legenda (para revisar e para gravar a narração lendo) e `<Slug>Limpo` sem legenda (para montar com a voz). Exportar o `.srt` com os tempos estimados.
7. **QA rápido:** `node tools/stills.mjs <Composição> out/qa <quadros> 0.5` renderiza um quadro por cena (aos 80% da cena) com um único bundle. Conferir tiras cortadas, textos saindo da tela e sobreposição com a legenda. Depois, render completo e `check_holds.py`.
8. **Imagens:** não usar imagens buscadas no Google (direitos desconhecidos; fotos de pessoas reais precisam de licença). Sem fotos licenciadas, **desenhar em código** (`props.tsx`): instrumentos, equipamentos, mapas, aldeia esquemática. Fotos licenciadas entram por `tools/cutout.py` → `<Img>` dentro de `<Sticker>`/`<Halftone>`.
9. **Tempo de render** (2 núcleos, 1080p): ≈ 2,5–3 quadros/s → 1:30 de vídeo leva ~12 min. Retícula (`<Halftone>`) em muitos objetos é o que mais pesa.

### Biblioteca de objetos desenhados (`src/videos/roots/props.tsx`, mover para `components/` quando repetirem)
Guitarra elétrica · violão · gerador · microfone · alfaia · zabumba · metrônomo · aldeia vista de cima (esquemática) · mapa do Brasil (contorno simplificado, projeção lon/lat) · vinil · fita cassete · polaroid.
