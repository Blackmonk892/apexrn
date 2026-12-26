import { existsSync } from 'node:fs';
import { lstat, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { DEFAULT_REGISTRY } from './registry.mjs';

export const CONFIG_FILE = 'apexrn.json';

export async function readPackageJson(cwd) {
  try {
    return JSON.parse(await readFile(join(cwd, 'package.json'), 'utf8'));
  } catch {
    throw new Error(`No package.json in ${cwd}. Run this from the root of your Expo app (or pass --cwd).`);
  }
}

export function installedPackages(pkg) {
  return new Set([...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.devDependencies ?? {})]);
}

// Configured directories are also embedded in generated import specifiers.
function projectDirectory(value, field) {
  if (typeof value !== 'string') throw new Error(`Invalid ${field}: use a project-relative directory.`);
  const normalized = value.replaceAll('\\', '/');
  const parts = normalized.split('/').filter((part) => part && part !== '.');
  if (normalized.startsWith('/') || !parts.length || parts.some((part) =>
    /[\u0000-\u001f<>:"'|?*]|[. ]$/.test(part) ||
    /^(?:\.git$|(?:con|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³])(?:\.|$))/i.test(part)
  )) {
    throw new Error(`Invalid ${field}: use a project-relative directory without parent segments or reserved names.`);
  }
  return parts.join('/');
}

function validateConfig(config) {
  if (typeof config.registry !== 'string' || !config.registry.trim()) {
    throw new Error('Invalid registry: use a URL or local directory.');
  }
  return {
    ...config,
    componentsDir: projectDirectory(config.componentsDir, 'componentsDir'),
    libDir: projectDirectory(config.libDir, 'libDir'),
  };
}

// Check each existing segment below the project root, including Windows
// junctions, before using a configured destination or an existing source file.
export async function projectFile(cwd, relative, directory = false) {
  const parts = relative.split('/');
  let current = cwd;
  let stat;
  for (const [index, part] of parts.entries()) {
    current = join(current, part);
    try {
      stat = await lstat(current);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      return { path: join(cwd, relative), stat: undefined };
    }
    const needsDirectory = index < parts.length - 1 || directory;
    if (stat.isSymbolicLink() || (needsDirectory ? !stat.isDirectory() : !stat.isFile() || stat.nlink > 1)) {
      throw new Error(`Unsafe project path "${relative}": expected a regular ${needsDirectory ? 'directory' : 'file'} without links.`);
    }
  }
  return { path: current, stat };
}

export function defaultConfig(cwd, flags) {
  const base = existsSync(join(cwd, 'src')) ? 'src/' : '';
  return validateConfig({
    componentsDir: flags['components-dir'] ?? `${base}components/apexrn`,
    libDir: flags['lib-dir'] ?? `${base}lib/apexrn`,
    registry: flags.registry ?? DEFAULT_REGISTRY,
  });
}

export async function readConfig(cwd, flags) {
  const file = (await projectFile(cwd, CONFIG_FILE)).path;
  let config;
  try {
    config = JSON.parse(await readFile(file, 'utf8'));
  } catch {
    throw new Error(`No ${CONFIG_FILE} found. Run \`npx apexrn init\` first.`);
  }
  return validateConfig({ ...config, ...(flags.registry ? { registry: flags.registry } : {}) });
}

export async function writeConfig(cwd, config, overwrite) {
  const { path } = await projectFile(cwd, CONFIG_FILE);
  await writeFile(path, JSON.stringify(config, null, 2) + '\n', { flag: overwrite ? 'w' : 'wx' });
}
