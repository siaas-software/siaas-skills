import { readdirSync, readFileSync, lstatSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const base = fileURLToPath(new URL('../skills/', import.meta.url));
const dirs = readdirSync(base, {withFileTypes:true});
if (!dirs.length) throw new Error('Missing sample Skills');
for (const dir of dirs) {
  if (!dir.isDirectory() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(dir.name)) throw new Error('Invalid directory '+dir.name);
  const skillRoot = join(base,dir.name), path = join(skillRoot,'SKILL.md');
  const entry = lstatSync(path);
  if (!entry.isFile() || entry.size > 30000) throw new Error('Expected bounded regular SKILL.md');
  const txt = new TextDecoder('utf-8', {fatal:true}).decode(readFileSync(path));
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(txt);
  if (!match) throw new Error(dir.name+': missing frontmatter');
  const name = /^name:\s*(.+)$/m.exec(match[1])?.[1]?.trim();
  const description = /^description:\s*(.+)$/m.exec(match[1])?.[1]?.trim();
  if (name !== dir.name || !description || description.length > 1024 || txt.length > 30000) throw new Error(dir.name+': invalid metadata or size');
  if (!txt.slice(match[0].length).trim()) throw new Error(dir.name+': empty body');
  let count = 0, bytes = 0;
  const seen = new Set();
  function checkTree(root, depth) {
    if (depth > 3) throw new Error('Nested references too deep');
    for (const f of readdirSync(root)) {
      const full = join(root, f), s=lstatSync(full);
      const key = full.toLowerCase();
      if (++count > 30 || seen.has(key)) throw new Error('Too many or duplicate entries');
      seen.add(key);
      if (s.isDirectory() && (depth !== 0 || f !== 'references')) throw new Error('Unexpected directory');
      if (s.isFile()) {
        bytes += s.size;
        if (bytes > 160000 || (s.mode & 0o111) ||
            !(depth === 0 ? f === 'SKILL.md' : /^[A-Za-z0-9_-]+\.md$/.test(f))) throw new Error('Unsupported portable file');
      }
      if (s.isSymbolicLink()) throw new Error('Symlink refused');
      if (s.isDirectory()) checkTree(full, depth+1);
      else if (!s.isFile() || !f.endsWith('.md') || s.size > 30000) throw new Error('Only bounded Markdown allowed');
    }
  }
  checkTree(skillRoot,0);
  process.stdout.write('PASS '+dir.name+'\n');
}
process.stdout.write('Static validation of '+dirs.length+' example Skills passed (not a safe ZIP importer).\n');
