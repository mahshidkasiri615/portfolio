import {execFileSync} from 'node:child_process';
import {cp, mkdir, mkdtemp, rename, rm, symlink, writeFile} from 'node:fs/promises';
import {basename, join, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const nextCli = fileURLToPath(import.meta.resolve('next/dist/bin/next'));
const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mahshidkasiri.ir');
if (siteUrl.protocol !== 'https:' || siteUrl.href !== siteUrl.origin + '/') {
  throw new Error('NEXT_PUBLIC_SITE_URL must be an HTTPS origin without a path.');
}

const workDirectory = join(root, '.next-pages');
await mkdir(workDirectory, {recursive: true});
const staging = await mkdtemp(join(workDirectory, 'build-'));
const staticApp = ['app', 'features', 'i18n', 'messages', 'public', 'shared'];
const buildFiles = ['next.config.ts', 'package.json', 'postcss.config.mjs', 'tsconfig.json', 'scripts/fonts.mjs'];
const serverRoutes = resolve(root, 'app/api');

try {
  await mkdir(join(staging, 'scripts'));
  await Promise.all([...staticApp, ...buildFiles].map(file =>
    cp(join(root, file), join(staging, file), {
      recursive: true,
      filter: source => resolve(source) !== serverRoutes,
    }),
  ));
  await symlink(join(root, 'node_modules'), join(staging, 'node_modules'), 'junction');

  const options = {
    cwd: staging,
    stdio: 'inherit',
    env: {
      ...process.env,
      NEXT_PUBLIC_SITE_URL: siteUrl.origin,
      PORTFOLIO_PAGES_EXPORT: '1',
      RESEND_API_KEY: '',
      CONTACT_FROM_EMAIL: '',
      PORTFOLIO_EMAIL_FORM: '',
    },
  };
  execFileSync(process.execPath, ['scripts/fonts.mjs'], options);
  execFileSync(process.execPath, [nextCli, 'build'], options);

  const output = join(staging, 'out');
  await writeFile(join(output, '.nojekyll'), '');
  await writeFile(join(output, 'index.html'), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mahshid Kasiri · Portfolio</title>
  <link rel="canonical" href="${siteUrl.origin}/en/">
  <meta http-equiv="refresh" content="0; url=./en/">
</head>
<body>
  <a href="./en/">English</a> · <a href="./fa/" lang="fa">فارسی</a>
</body>
</html>
`);
  const destination = join(workDirectory, basename(staging).replace('build-', 'site-'));
  await rename(output, destination);
  console.log(`\nPublish the contents of ${relative(root, destination)}`);
} finally {
  await rm(staging, {recursive: true, force: true});
}
