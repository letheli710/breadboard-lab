// The pages that share one main-menu entry, as a strip of tabs under the header: 参考 (field
// guide, calculations, teardowns) and 自由搭建 (the free bench, importing files). The bench pages
// have no strip (the board needs the height); the sandbox reaches the import page from its panel.

import { tr } from '../core/i18n';
import type { Mode } from '../state/store';

const GROUPS: { mode: Mode; href: string; zh: string; en: string }[][] = [
  [
    { mode: 'guide', href: '#/guide', zh: '知识手册', en: 'Field guide' },
    { mode: 'calc', href: '#/calc', zh: '计算', en: 'Calculations' },
    { mode: 'inside', href: '#/inside', zh: '拆开看', en: 'Inside' },
  ],
  [
    { mode: 'sandbox', href: '#/sandbox', zh: '搭电路', en: 'Build a circuit' },
    { mode: 'import', href: '#/import', zh: '导入题目', en: 'Import files' },
  ],
];

export function SubTabs({ mode }: { mode: Mode }) {
  if (mode === 'sandbox') return null;
  const group = GROUPS.find((g) => g.some((t) => t.mode === mode));
  if (!group) return null;
  return (
    <nav className="sub-tabs" aria-label={group[0].mode === 'guide' ? tr('参考', 'Reference') : tr('自由搭建', 'Build')}>
      {group.map((t) => (
        <a key={t.mode} href={t.href} className={t.mode === mode ? 'on' : ''} aria-current={t.mode === mode ? 'page' : undefined}>
          {tr(t.zh, t.en)}
        </a>
      ))}
    </nav>
  );
}
