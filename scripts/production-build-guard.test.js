// @vitest-environment node
import { access, mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { build } from 'vite';
import { productionBuildGuard } from './production-build-guard.mjs';

const directories = [];

afterEach(async () => {
  await Promise.all(directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true })));
});

async function fixture(entry) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'airisk-build-guard-'));
  directories.push(root);
  await writeFile(path.join(root, 'index.html'), '<script type="module" src="/main.js"></script>');
  await writeFile(path.join(root, 'main.js'), entry);
  return root;
}

function buildFixture(root) {
  return build({
    root,
    configFile: false,
    logLevel: 'silent',
    plugins: [productionBuildGuard()],
    build: { minify: false },
  });
}

test('allows production modules and assets', async () => {
  const root = await fixture('console.log("application");');
  await mkdir(path.join(root, 'public'));
  await writeFile(path.join(root, 'public', 'robots.txt'), 'User-agent: *');
  await expect(buildFixture(root)).resolves.toBeDefined();
});

test.each(['setupTests.js', 'widget.test.js', 'widget.spec.jsx'])(
  'rejects production imports of %s',
  async (name) => {
    const root = await fixture(`import "./${name}";`);
    await writeFile(path.join(root, name), 'console.log("test module");');
    await expect(buildFixture(root)).rejects.toThrow('Test module included in production build');
  },
);

test('rejects imported test dependencies', async () => {
  const root = await fixture('import "./node_modules/playwright-core/index.js";');
  const moduleDir = path.join(root, 'node_modules', 'playwright-core');
  await mkdir(moduleDir, { recursive: true });
  await writeFile(path.join(moduleDir, 'index.js'), 'console.log("playwright");');
  await expect(buildFixture(root)).rejects.toThrow('Test module included in production build');
});

test('rejects test files copied from public assets', async () => {
  const root = await fixture('console.log("application");');
  await mkdir(path.join(root, 'public', 'e2e'), { recursive: true });
  await writeFile(path.join(root, 'public', 'e2e', 'assessment.js'), 'test data');
  await expect(buildFixture(root)).rejects.toThrow('Test files included in public assets: e2e');
  await expect(access(path.join(root, 'dist', 'e2e'))).rejects.toMatchObject({ code: 'ENOENT' });
});
