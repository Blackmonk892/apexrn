// Reads registry JSON from an http(s) URL or a local directory (used for
// offline work and tests). Validate the manifest before it can drive file
// writes or dependency installation.

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const DEFAULT_REGISTRY = "https://apexrn.pages.dev";

const ITEM_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PACKAGE_NAME = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/;
const ITEM_TYPE = new Set(["component", "lib", "theme"]);

function itemName(name) {
  if (typeof name !== "string" || !ITEM_NAME.test(name))
    throw new Error("Invalid registry item name.");
  return name;
}

function filePath(path, type) {
  const dir = type === "component" ? "components" : "lib";
  const match =
    typeof path === "string" &&
    /^(components|lib)\/([a-z0-9-]+)\.tsx?$/.exec(path);
  if (
    !match ||
    match[1] !== dir ||
    /^(?:index|con|prn|aux|nul|com[0-9]|lpt[0-9])$/.test(match[2])
  ) {
    throw new Error("Registry contains an unsafe file path.");
  }
  return path;
}

function validateEntry(entry) {
  const name = itemName(entry?.name);
  if (
    !ITEM_TYPE.has(entry.type) ||
    typeof entry.description !== "string" ||
    /[\u0000-\u001f\u007f-\u009f]/.test(entry.description) ||
    !Array.isArray(entry.registryDependencies) ||
    !Array.isArray(entry.dependencies)
  ) {
    throw new Error(`Invalid registry metadata for "${name}".`);
  }
  entry.registryDependencies.forEach(itemName);
  if (
    entry.dependencies.some(
      (pkg) =>
        typeof pkg !== "string" || pkg.length > 214 || !PACKAGE_NAME.test(pkg),
    )
  ) {
    throw new Error(
      `Invalid npm dependency for "${name}": expected a package name.`,
    );
  }
}

function validateFiles(files, type, pathFor) {
  if (!Array.isArray(files) || !files.length)
    throw new Error("Invalid registry file list.");
  const paths = files.map((file) => filePath(pathFor(file), type));
  if (new Set(paths).size !== paths.length)
    throw new Error("Duplicate registry file path.");
  return paths;
}

async function readJson(base, rel) {
  const isUrl = /^https?:\/\//.test(base);
  const where = isUrl
    ? `${base.replace(/\/$/, "")}/${rel}`
    : resolve(base.startsWith("file:") ? fileURLToPath(base) : base, rel);
  try {
    if (isUrl) {
      const res = await fetch(where, { signal: AbortSignal.timeout(30_000) });
      if (where.startsWith("https:") && !res.url.startsWith("https:")) {
        throw new Error("the HTTPS registry redirected to an insecure URL");
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    }
    return JSON.parse(await readFile(where, "utf8"));
  } catch (err) {
    throw new Error(
      `Could not read registry file ${where} (${err.message}). Check --registry or the "registry" field in apexrn.json.`,
    );
  }
}

export async function getIndex(base) {
  const index = await readJson(base, "index.json");
  if (!Array.isArray(index?.items)) throw new Error("Invalid registry index.");
  const names = new Set();
  for (const entry of index.items) {
    validateEntry(entry);
    if (names.has(entry.name))
      throw new Error(`Duplicate registry item "${entry.name}".`);
    names.add(entry.name);
    validateFiles(entry.files, entry.type, (path) => path);
  }
  return index;
}

export async function getItem(base, name, entry) {
  const item = await readJson(base, `r/${itemName(name)}.json`);
  validateEntry(item);
  if (item.name !== name || (entry && item.type !== entry.type)) {
    throw new Error(`Registry item "${name}" does not match its manifest.`);
  }
  const paths = validateFiles(item.files, item.type, (file) => file?.path);
  if (
    item.files.some((file) => typeof file.content !== "string") ||
    (entry &&
      (paths.length !== entry.files.length ||
        paths.some((path) => !entry.files.includes(path))))
  ) {
    throw new Error(`Invalid registry files for "${name}".`);
  }
  return item;
}

/** Items to install for `names`, dependencies first. */
export async function resolveClosure(base, names) {
  const index = await getIndex(base);
  const known = new Map(index.items.map((i) => [i.name, i]));
  const order = [];
  const visiting = new Set();
  const visit = (name, from) => {
    if (order.includes(name)) return;
    const entry = known.get(name);
    if (!entry) {
      const hint = [...known.keys()]
        .filter((k) => k.includes(name) || name.includes(k))
        .slice(0, 3);
      throw new Error(
        `Unknown component "${name}"${from ? ` (required by ${from})` : ""}.${
          hint.length ? ` Did you mean: ${hint.join(", ")}?` : ""
        } Run \`apexrn list\`.`,
      );
    }
    if (visiting.has(name))
      throw new Error(`Circular dependency involving "${name}".`);
    visiting.add(name);
    entry.registryDependencies.forEach((d) => visit(d, name));
    visiting.delete(name);
    order.push(name);
  };
  names.forEach((n) => visit(n));
  return { index, order: order.map((n) => known.get(n)) };
}
