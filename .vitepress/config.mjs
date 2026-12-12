// Tulpar wiki. Every folder next to this one is a plugin; its pages form one sidebar group, ordered by the frontmatter
// `order` (index first, then the fixed pages of WIKI-TEMPLATE.md, then the rest by name).
import { defineConfig } from 'vitepress';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FIXED = ['index', 'commands', 'configuration', 'menus', 'languages', 'placeholders', 'network', 'api'];
const LAST = ['faq'];
const PLATFORM = 'platform';

function frontmatter(file) {
  const m = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const out = {};
  if (m) for (const line of m[1].split('\n')) { const [k, ...v] = line.split(':'); if (k && v.length) out[k.trim()] = v.join(':').trim().replace(/^["']|["']$/g, ''); }
  return out;
}
function rank(name, fm) {
  if (FIXED.includes(name)) return FIXED.indexOf(name);
  if (LAST.includes(name)) return 1000;
  return 100 + Number(fm.order || 50);
}
function group(dir) {
  const files = readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.md'));
  const pages = files.map((f) => {
    const name = f.replace(/\.md$/, '');
    const fm = frontmatter(join(ROOT, dir, f));
    return { name, fm, text: name === 'index' ? 'Overview' : fm.title || name.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()) };
  }).sort((a, b) => rank(a.name, a.fm) - rank(b.name, b.fm) || a.name.localeCompare(b.name));
  const index = pages.find((p) => p.name === 'index');
  return {
    text: index?.fm.title || dir,
    collapsed: dir !== PLATFORM,
    items: pages.map((p) => ({ text: p.text, link: `/${dir}/${p.name === 'index' ? '' : p.name}` })),
  };
}
const plugins = readdirSync(ROOT).filter((d) => !d.startsWith('.') && d !== 'node_modules' && statSync(join(ROOT, d)).isDirectory());
const sidebar = [PLATFORM, ...plugins.filter((d) => d !== PLATFORM).sort()].filter((d) => plugins.includes(d)).map(group);

export default defineConfig({
  // GitHub Pages serves the site under /TulparWiki/; a custom domain sets DOCS_BASE=/ in the workflow.
  base: process.env.DOCS_BASE || '/TulparWiki/',
  title: 'Tulpar Plugins',
  description: 'Documentation of the Tulpar plugins for Paper and Folia',
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: 'localhostLinks',
  themeConfig: {
    nav: [{ text: 'Platform', link: '/platform/' }, { text: 'Plugins', link: '/' }],
    sidebar,
    search: { provider: 'local' },
    outline: [2, 3],
    socialLinks: [{ icon: 'discord', link: 'https://discord.gg/rxWA7MdnbV' }, { icon: 'github', link: 'https://github.com/YmirSonmez/TulparWiki' }],
    editLink: { pattern: 'https://github.com/YmirSonmez/TulparWiki/edit/main/:path', text: 'Edit this page' },
  },
});
