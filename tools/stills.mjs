// Renderiza vários quadros de uma composição com um único bundle (QA rápido).
// Uso: node tools/stills.mjs <compositionId> <outDir> <frame1,frame2,...> [scale]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [id, outDir, framesArg, scaleArg] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id, browserExecutable: '/usr/bin/google-chrome'});
for (const fr of framesArg.split(',').map(Number)) {
  await renderStill({serveUrl, composition, frame: fr, output: `${outDir}/f${String(fr).padStart(5, '0')}.png`, scale: Number(scaleArg ?? 0.5), browserExecutable: '/usr/bin/google-chrome'});
  console.log('ok', fr);
}
