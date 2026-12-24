import { describe, expect, it } from 'vitest';
import { estimateTokensHeuristic, routeTask } from '../../installer/router.js';

describe('UACMS master skill router', () => {
  it('routes e-commerce website to full-lifecycle T4 phased plan', () => {
    const res = routeTask('Build an e-commerce website with Stripe payments');
    const ids = res.modules.map((m) => m.id);
    expect(res.tier).toBe('T4');
    expect(ids).toContain('product-engineering');
    expect(ids).toContain('ui-ux-engineering');
    expect(ids).toContain('frontend-engineering');
    expect(ids).toContain('backend-engineering');
    expect(ids).toContain('database-engineering');
    expect(ids).toContain('api-integrations');
    expect(ids).toContain('security-engineering');
    expect(res.phasedPlan && res.phasedPlan.length).toBeGreaterThanOrEqual(3);
    expect(res.multiAgentRecommended).toBe(true);
  });

  it('routes 3D mobile game to game + mobile engineering', () => {
    const res = routeTask('Create a 3D mobile game in Unity with in-app purchases');
    const ids = res.modules.map((m) => m.id);
    expect(ids).toContain('game-engineering');
    expect(ids).toContain('mobile-engineering');
    expect(res.references).toContain('references/technology-guides/game-engines.md');
  });

  it('routes production API vulnerability fix to T5 security remediation', () => {
    const res = routeTask('Fix a production API vulnerability (SQL injection and broken auth)');
    const ids = res.modules.map((m) => m.id);
    expect(res.tier).toBe('T5');
    expect(ids).toContain('security-engineering');
    expect(ids).toContain('backend-engineering');
    expect(ids).toContain('testing-and-qa');
  });

  it('routes principal-engineer trade-off and project memory requests to brain', () => {
    const res = routeTask('Act as brain principal engineer: review architecture trade-offs and update project memory');
    const ids = res.modules.map((m) => m.id);
    expect(ids).toContain('brain');
    expect(res.references).toContain('skills/brain/references/decision-checklists.md');
  });

  it('routes anti-AI-slop and editorial monochrome website requests to human-craft and editorial-web-craft', () => {
    const hc = routeTask('Audit my website and copy for AI tells and no neon colors');
    expect(hc.modules.map((m) => m.id)).toContain('human-craft');
    expect(hc.references).toContain('skills/human-craft/references/ai-tells-field-guide.md');

    const ew = routeTask('Build a creative monochrome editorial web landing page with no 3d and no neon');
    expect(ew.modules.map((m) => m.id)).toContain('editorial-web-craft');
    expect(ew.references).toContain('skills/editorial-web-craft/references/creative-patterns.md');
  });

  it('respects progressive disclosure token budgets and enabled module subsets', () => {
    const focused = routeTask('Optimize a slow PostgreSQL query');
    expect(focused.tokenSavingsPercent).toBeGreaterThanOrEqual(75);
    expect(focused.modules.length).toBeLessThanOrEqual(4);

    const subset = routeTask('Build a Next.js website with Docker', {
      enabledModuleIds: ['frontend-engineering', 'security-engineering'],
    });
    expect(subset.modules.map((m) => m.id)).toEqual(['frontend-engineering']);
    expect(estimateTokensHeuristic('hello world')).toBeGreaterThan(0);
  });
});
