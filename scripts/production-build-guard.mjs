import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const testFile = /(?:^|\/)(?:__tests__|tests?|e2e|test-results|playwright-report|coverage)(?:\/|$)|(?:^|\/)(?:setupTests|playwright(?:\.config)?)(?:\.[^/]*)?$|\.(?:test|spec|e2e)\.[^/]+$/i;
const testDependency = /(?:^|\/)node_modules\/(?:@playwright|playwright(?:-core)?|@vitest|vitest|@testing-library|jsdom)(?:\/|$)/i;

async function findTestAssets(directory, relative = '') {
  const entries = await readdir(path.join(directory, relative), { withFileTypes: true });
  const matches = [];
  for (const entry of entries) {
    const name = path.posix.join(relative, entry.name);
    if (testFile.test(name)) {
      matches.push(name);
    } else if (entry.isDirectory()) {
      matches.push(...await findTestAssets(directory, name));
    }
  }
  return matches;
}

export function productionBuildGuard() {
  let outputDirectory;
  let projectRoot;
  return {
    name: 'production-build-guard',
    apply: 'build',
    async configResolved(config) {
      projectRoot = config.root;
      outputDirectory = path.resolve(config.root, config.build.outDir);
      if (config.publicDir) {
        const exists = await stat(config.publicDir).then(
          (entry) => entry.isDirectory(),
          (error) => {
            if (error.code === 'ENOENT') return false;
            throw error;
          },
        );
        if (exists) {
          const matches = await findTestAssets(config.publicDir);
          if (matches.length) {
            throw new Error(`Test files included in public assets: ${matches.join(', ')}`);
          }
        }
      }
    },
    generateBundle(_options, bundle) {
      for (const output of Object.values(bundle)) {
        if (testFile.test(output.fileName)) {
          this.error(`Test file included in production output: ${output.fileName}`);
        }
        if (output.type !== 'chunk') continue;
        for (const id of output.moduleIds) {
          const normalized = id.replaceAll('\\', '/').split('?')[0];
          const isDependency = normalized.includes('/node_modules/');
          const projectPath = path.relative(projectRoot, normalized).replaceAll('\\', '/');
          if (testDependency.test(normalized) || (!isDependency && testFile.test(projectPath))) {
            this.error(`Test module included in production build: ${id}`);
          }
        }
      }
    },
    async writeBundle() {
      const matches = await findTestAssets(outputDirectory);
      if (matches.length) {
        this.error(`Test files included in production output: ${matches.join(', ')}`);
      }
    },
  };
}
