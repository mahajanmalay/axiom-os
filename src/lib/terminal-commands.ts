// Terminal command engine
import { PROFILE, PROJECTS, SKILLS, BLOG_POSTS } from '@/data/defaults';

export interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'success' | 'info' | 'system';
  content: string;
  html?: boolean;
}

let lineCounter = 0;
const newLine = (type: TerminalLine['type'], content: string, html = false): TerminalLine => ({
  id: `line-${++lineCounter}-${Date.now()}`,
  type,
  content,
  html,
});

// ── Command Handlers ──────────────────────────────────────

function cmdWhoami(): TerminalLine[] {
  return [
    newLine('output', `<span class="term-green">→ ${PROFILE.name} (${PROFILE.handle})</span>`, true),
    newLine('output', `   Role: ${PROFILE.title}`),
    newLine('output', `   Location: ${PROFILE.location}`),
    newLine('output', `   Phone: <span class="term-dim">${PROFILE.phone}</span>`, true),
    newLine('output', `   Email: <a href="mailto:${PROFILE.email}" style="color:var(--blue);text-decoration:underline">${PROFILE.email}</a>`, true),
    newLine('output', `   GitHub: <a href="${PROFILE.github}" target="_blank" style="color:var(--blue);text-decoration:underline">${PROFILE.github}</a>`, true),
    newLine('output', `   LinkedIn: <a href="${PROFILE.linkedin}" target="_blank" style="color:var(--blue);text-decoration:underline">${PROFILE.linkedin}</a>`, true),
    newLine('output', `   HackerRank: <a href="${PROFILE.hackerrank}" target="_blank" style="color:var(--blue);text-decoration:underline">${PROFILE.hackerrank}</a>`, true),
    newLine('output', `   Internship: <span class="term-green">Crayod Market Research — Software Engineer Intern</span>`, true),
  ];
}

function cmdLs(args: string[]): TerminalLine[] {
  const target = args[0] || '';
  if (target === 'projects' || target === './projects') {
    const lines = [
      newLine('output', `total ${PROJECTS.length}`),
    ];
    PROJECTS.forEach(p => {
      const statusColor = p.status === 'RUNNING' ? 'var(--green)' : 'var(--text-ghost)';
      lines.push(newLine('output',
        `-rwxr-xr-x  1 axm_dev  engineers  <span style="color:${statusColor}">● ${p.id.padEnd(20)}</span> ${p.version}   <span class="term-dim">${p.description.slice(0, 50)}...</span>`,
        true
      ));
    });
    return lines;
  }
  if (target === 'blog' || target === './blog') {
    return BLOG_POSTS.map(post =>
      newLine('output', `<span class="term-green">${post.date}</span>  ${post.id}.md  <span class="term-dim">${post.title}</span>`, true)
    );
  }
  if (!target) {
    return [
      newLine('output', '<span class="term-blue">projects/</span>  <span class="term-blue">blog/</span>  <span class="term-blue">apps/</span>  about.md  contact.md  resume.pdf', true),
    ];
  }
  return [newLine('error', `ls: cannot access '${target}': No such file or directory`)];
}

function cmdOpen(args: string[]): TerminalLine[] & { action?: string } {
  const target = args[0];
  const validWindows: Record<string, string> = {
    projects: 'projects',
    blog: 'blog',
    about: 'about',
    terminal: 'terminal',
    files: 'filemanager',
    contact: 'contact',
  };
  if (!target) {
    return [newLine('error', 'Usage: open [projects|blog|about|files|contact]')];
  }
  const win = validWindows[target.toLowerCase()];
  if (win) {
    const result: any = [newLine('success', `Opening ${target}...`)];
    result.action = `open:${win}`;
    return result;
  }
  return [newLine('error', `open: unknown target '${target}'. Try: projects, blog, about, files, contact`)];
}

function cmdCat(args: string[]): TerminalLine[] {
  const file = args[0];
  if (file === 'about.md') {
    return [
      newLine('output', `# ${PROFILE.name}`),
      newLine('output', ''),
      newLine('output', PROFILE.bio),
      newLine('output', ''),
      newLine('output', '## Skills'),
      ...SKILLS.slice(0, 5).map(s => newLine('output', `  - ${s.name} (${s.level}%)`)),
      newLine('output', ''),
      newLine('output', '## Philosophy'),
      newLine('output', '  "Quality is not an act, it is a habit."'),
    ];
  }
  if (file === 'resume.pdf') {
    return [newLine('info', 'resume.pdf: Binary file. Use `download resume` to save.')];
  }
  if (!file) {
    return [newLine('error', 'Usage: cat <filename>')];
  }
  return [newLine('error', `cat: ${file}: No such file or directory`)];
}

function cmdPs(): TerminalLine[] {
  const lines = [
    newLine('output', '<span class="term-muted">  PID   PROCESS                CPU    MEM</span>', true),
    newLine('output', '<span class="term-ghost">  ───   ──────────────────── ─────  ─────</span>', true),
  ];
  SKILLS.forEach(skill => {
    const cpu = (Math.random() * 4 + 0.2).toFixed(1);
    const mem = (Math.random() * 120 + 20).toFixed(0);
    const bar = '█'.repeat(Math.floor(skill.level / 14)) + '░'.repeat(7 - Math.floor(skill.level / 14));
    lines.push(newLine('output',
      `  <span class="term-muted">${skill.pid}</span>  <span class="term-green">${skill.name.padEnd(20)}</span> <span class="term-dim">${String(cpu).padStart(4)}%  ${String(mem).padStart(4)}MB</span>  <span style="color:var(--green-dim)">${bar}</span>`,
      true
    ));
  });
  return lines;
}

function cmdUptime(): TerminalLine[] {
  const up = Math.floor((Date.now() - new Date().setHours(0, 0, 0, 0)) / 1000);
  const h = Math.floor(up / 3600), m = Math.floor((up % 3600) / 60), s = up % 60;
  return [
    newLine('output', `  ${new Date().toLocaleTimeString()} up ${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')},  1 user,  load average: 0.42, 0.38, 0.35`),
  ];
}

function cmdDownload(args: string[]): TerminalLine[] {
  const target = args[0];
  if (!target) return [newLine('error', 'Usage: download [apk-name|resume]')];
  if (target === 'resume') {
    return [
      newLine('info', 'Preparing resume.pdf...'),
      newLine('success', '✓ Resume ready. Opening file manager...'),
    ];
  }
  const app = PROJECTS.find(p => p.id.includes(target) || p.name.toLowerCase().includes(target));
  if (app && app.apk) {
    return [
      newLine('info', `Initiating download: ${app.name} ${app.version}`),
      newLine('output', `File size: ${app.size}`),
      newLine('success', `✓ Download started. Check file manager.`),
    ];
  }
  return [newLine('error', `No downloadable file found for '${target}'`)];
}

async function* cmdRunTests(): AsyncGenerator<TerminalLine> {
  const testSuites = [
    { suite: 'unit/auth.test.ts',        tests: 24, passed: 24 },
    { suite: 'unit/api.test.ts',          tests: 31, passed: 31 },
    { suite: 'integration/db.test.ts',    tests: 18, passed: 17 },
    { suite: 'e2e/login.spec.ts',         tests: 8,  passed: 8  },
    { suite: 'e2e/checkout.spec.ts',      tests: 12, passed: 11 },
    { suite: 'automation/smoke.test.ts',  tests: 45, passed: 45 },
  ];

  yield newLine('info', '  Launching test runner: axiom-qa v8.2.1');
  yield newLine('output', '  Detecting test files...');
  await delay(300);
  yield newLine('output', `  Found ${testSuites.length} test suites`);
  await delay(200);
  yield newLine('output', '');

  let totalPassed = 0, totalFailed = 0, totalTests = 0;

  for (const s of testSuites) {
    await delay(400 + Math.random() * 400);
    const failed = s.tests - s.passed;
    totalPassed += s.passed;
    totalFailed += failed;
    totalTests += s.tests;
    const icon = failed === 0 ? '✓' : '✗';
    const color = failed === 0 ? 'var(--green)' : 'var(--red)';
    yield newLine('output',
      `  <span style="color:${color}">${icon}</span>  ${s.suite.padEnd(36)} <span class="term-muted">${s.passed}/${s.tests}</span>`,
      true
    );
  }

  await delay(300);
  yield newLine('output', '');
  yield newLine('output', `  <span class="term-muted">─────────────────────────────────────────────</span>`, true);
  yield newLine('success',
    `  <span style="color:var(--green)">✓ ${totalPassed} passed</span>  ${totalFailed > 0 ? `<span style="color:var(--red)">✗ ${totalFailed} failed</span>` : ''}  <span class="term-muted">in ${(2.4 + Math.random()).toFixed(2)}s</span>`,
    true
  );
}

function cmdHelp(): TerminalLine[] {
  const commands = [
    ['whoami',           'Display user profile information'],
    ['ls [path]',        'List files (e.g. ls projects, ls blog)'],
    ['open <target>',    'Open a window (projects|blog|about|files|contact)'],
    ['cat <file>',       'Read a file (e.g. cat about.md)'],
    ['ps',               'Show running processes (tech stack)'],
    ['uptime',           'Show system uptime'],
    ['download <name>',  'Download APK or resume'],
    ['run tests',        'Execute the test suite'],
    ['clear',            'Clear terminal output'],
    ['help',             'Show this help message'],
  ];
  const lines: TerminalLine[] = [
    newLine('output', '<span class="term-green">AXIOM OS — Available Commands</span>', true),
    newLine('output', '<span class="term-ghost">────────────────────────────────────────</span>', true),
  ];
  commands.forEach(([cmd, desc]) => {
    lines.push(newLine('output',
      `  <span class="term-green">${cmd.padEnd(22)}</span> <span class="term-muted">${desc}</span>`,
      true
    ));
  });
  lines.push(newLine('output', ''));
  lines.push(newLine('output', '<span class="term-ghost">Tip: double-click desktop icons to open windows</span>', true));
  return lines;
}

// ── Main Parser ──────────────────────────────────────────

export type CommandResult = {
  lines: TerminalLine[];
  action?: string;
  isAsync?: boolean;
  asyncGen?: AsyncGenerator<TerminalLine>;
};

export function parseCommand(input: string): CommandResult {
  const trimmed = input.trim();
  const parts = trimmed.split(/\s+/);
  const cmd = parts[0]?.toLowerCase();
  const args = parts.slice(1);

  switch (cmd) {
    case 'whoami':
      return { lines: cmdWhoami() };
    case 'ls':
      return { lines: cmdLs(args) };
    case 'open':
      const openResult = cmdOpen(args) as any;
      return { lines: openResult, action: openResult.action };
    case 'cat':
      return { lines: cmdCat(args) };
    case 'ps':
      return { lines: cmdPs() };
    case 'uptime':
      return { lines: cmdUptime() };
    case 'download':
      return { lines: cmdDownload(args) };
    case 'run':
      if (args[0] === 'tests' || args[0] === 'test') {
        return { lines: [], isAsync: true, asyncGen: cmdRunTests() };
      }
      return { lines: [newLine('error', `run: unknown command '${args[0]}'. Try: run tests`)] };
    case 'clear':
      return { lines: [], action: 'clear' };
    case 'help':
    case '--help':
    case '-h':
      return { lines: cmdHelp() };
    case 'exit':
    case 'quit':
      return { lines: [newLine('info', 'Use the window close button to close this terminal.')], action: undefined };
    case '':
      return { lines: [] };
    default:
      return {
        lines: [
          newLine('error', `command not found: ${cmd}`),
          newLine('output', `  <span class="term-ghost">Type <span class="term-green">help</span> for available commands.</span>`, true),
        ]
      };
  }
}

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
