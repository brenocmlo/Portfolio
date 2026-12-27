import fs from 'node:fs';
import path from 'node:path';

const PROJECTS_PATH = path.resolve('src/data/projects.json');
const GITHUB_USER = process.env.GITHUB_USER || 'brenocmlo';
const PORTFOLIO_TOPIC = process.env.PORTFOLIO_TOPIC || 'portfolio';
const DRY_RUN = process.argv.includes('--dry-run');

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function normalizeProject(raw, source = 'manual') {
  const titlePt = typeof raw.title === 'object' ? raw.title['pt-BR'] : raw.title;
  const titleEn = typeof raw.title === 'object' ? raw.title.en : (raw.titleEn || raw.title);
  const subtitlePt = typeof raw.subtitle === 'object' ? raw.subtitle['pt-BR'] : (raw.subtitle || 'Projeto em Destaque');
  const subtitleEn = typeof raw.subtitle === 'object' ? raw.subtitle.en : (raw.subtitleEn || raw.subtitle || 'Featured Project');
  const descPt = typeof raw.description === 'object' ? raw.description['pt-BR'] : (raw.description || '');
  const descEn = typeof raw.description === 'object' ? raw.description.en : (raw.descriptionEn || raw.description || '');

  const tags = Array.isArray(raw.tags)
    ? raw.tags.map((t) => String(t).trim()).filter(Boolean)
    : String(raw.tags || '').split(',').map((t) => t.trim()).filter(Boolean);

  const validCategories = new Set(['sites', 'systems', 'data']);
  const category = validCategories.has(raw.category) ? raw.category : 'systems';

  return {
    id: raw.id ? slugify(raw.id) : slugify(titlePt),
    title: { 'pt-BR': titlePt, en: titleEn },
    subtitle: { 'pt-BR': subtitlePt, en: subtitleEn },
    description: { 'pt-BR': descPt, en: descEn },
    image: raw.image || null,
    tags: tags.slice(0, 6),
    icon: raw.icon || (category === 'data' ? 'database' : category === 'sites' ? 'globe' : 'code'),
    accent: raw.accent || (category === 'data' ? 'emerald' : 'cyan'),
    link: raw.link || null,
    category,
    source: raw.source || source,
  };
}

async function fetchTaggedRepos() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'brenocmlo-portfolio-sync',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  const repos = await res.json();
  return repos.filter((r) => !r.fork && Array.isArray(r.topics) && r.topics.includes(PORTFOLIO_TOPIC));
}

async function main() {
  const existing = JSON.parse(fs.readFileSync(PROJECTS_PATH, 'utf8'));
  const byId = new Map(existing.map((p) => [p.id, p]));
  const added = [];

  // 1. Direct payload (Muse / LinkedIn / workflow_dispatch)
  if (process.env.PROJECT_PAYLOAD) {
    const payload = JSON.parse(process.env.PROJECT_PAYLOAD);
    if (payload.title) {
      const normalized = normalizeProject(payload, payload.source || 'muse-linkedin');
      if (!byId.has(normalized.id)) {
        existing.unshift(normalized);
        byId.set(normalized.id, normalized);
        added.push(`${normalized.id} (payload)`);
      } else {
        const idx = existing.findIndex((p) => p.id === normalized.id);
        existing[idx] = { ...existing[idx], ...normalized };
        added.push(`${normalized.id} (updated)`);
      }
    }
  }

  // 2. GitHub repos tagged with topic `portfolio`
  if (!process.env.SKIP_GITHUB_SYNC) {
    const repos = await fetchTaggedRepos();
    for (const repo of repos) {
      const id = slugify(repo.name);
      if (byId.has(id)) continue;

      const isData = repo.topics.some((t) => ['data', 'etl', 'bi', 'powerbi', 'analytics', 'ai', 'ml'].includes(t));
      const isSite = repo.topics.some((t) => ['landing-page', 'website', 'site'].includes(t));
      const category = isData ? 'data' : isSite ? 'sites' : 'systems';

      const project = normalizeProject(
        {
          id,
          title: repo.name.replace(/[-_]+/g, ' '),
          subtitle: isData ? 'Engenharia de Dados & IA' : 'Projeto GitHub',
          subtitleEn: isData ? 'Data Engineering & AI' : 'GitHub Project',
          description: repo.description || 'Projeto publicado no GitHub.',
          descriptionEn: repo.description || 'Project published on GitHub.',
          tags: [repo.language, ...repo.topics.filter((t) => t !== PORTFOLIO_TOPIC)].filter(Boolean),
          link: repo.homepage || repo.html_url,
          category,
        },
        'github-topic'
      );

      existing.unshift(project);
      byId.set(id, project);
      added.push(`${id} (github)`);
    }
  }

  if (added.length === 0) {
    console.log('No new projects to sync.');
    return;
  }

  console.log(`Synced ${added.length} project(s): ${added.join(', ')}`);
  if (!DRY_RUN) {
    fs.writeFileSync(PROJECTS_PATH, JSON.stringify(existing, null, 2) + '\n');
  } else {
    console.log('[dry-run] No files written.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
