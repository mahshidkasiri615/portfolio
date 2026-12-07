import {cp, mkdir, readFile, writeFile} from 'node:fs/promises';

const families = ['manrope','cormorant-garamond','vazirmatn','noto-sans-arabic','noto-sans-sc','noto-sans-jp'];
for (const name of families) {
  const source = new URL(`../node_modules/@fontsource-variable/${name}/`,import.meta.url);
  const target = new URL(`../public/fonts/${name}/`,import.meta.url);
  await mkdir(target,{recursive:true});
  const normal = await readFile(new URL('index.css', source),'utf8');
  const italic = name === 'cormorant-garamond' ? await readFile(new URL('wght-italic.css', source),'utf8') : '';
  const css = normal+'\n'+italic;
  await writeFile(new URL('index.css',target),css);
  await mkdir(new URL('files/',target),{recursive:true});
  const paths = new Set([...css.matchAll(/url\(['"]?(\.\/files\/[^)'"]+)['"]?\)/g)].map(match=>match[1]));
  await Promise.all([...paths,'LICENSE'].map(path=>cp(new URL(path,source),new URL(path,target))));
}

/** IRANSans (Fontiran) — used for Persian UI/body/display */
const iranSource = new URL('../node_modules/iransans/', import.meta.url);
const iranTarget = new URL('../public/fonts/iransans/', import.meta.url);
await mkdir(new URL('files/', iranTarget), {recursive:true});
const iranFaces = [
  {file:'IRANSansWeb_UltraLight', weight:200},
  {file:'IRANSansWeb_Light', weight:300},
  {file:'IRANSansWeb', weight:400},
  {file:'IRANSansWeb_Medium', weight:500},
  {file:'IRANSansWeb_Bold', weight:700},
];
for (const face of iranFaces) {
  await cp(new URL(`woff2/${face.file}.woff2`, iranSource), new URL(`files/${face.file}.woff2`, iranTarget));
  await cp(new URL(`woff/${face.file}.woff`, iranSource), new URL(`files/${face.file}.woff`, iranTarget));
}
const iranCss = iranFaces.map(({file, weight}) => `@font-face {
  font-family: 'IRANSans';
  font-style: normal;
  font-display: swap;
  font-weight: ${weight};
  src: url(./files/${file}.woff2) format('woff2'),
       url(./files/${file}.woff) format('woff');
}`).join('\n\n') + '\n';
await writeFile(new URL('index.css', iranTarget), iranCss);
