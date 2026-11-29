import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(__dirname, '../..');

describe('Design System Parity & Ecosystem Invariants', () => {
  it('uses unified Pastel-Tech tokens without legacy Coral Rose (#ff7889)', () => {
    const css = fs.readFileSync(path.join(root, 'src/styles/global.css'), 'utf8');
    expect(css).toContain('#8b5cf6');
    expect(css).toContain('#2ee6e5');
    expect(css).toContain('#cdb4f6');
    expect(css).toContain('#fbcfe8');
    expect(css).toContain('#b2eff7');
    expect(css.toLowerCase()).not.toContain('#ff7889');
    expect(css).toContain('scrollbar-color');
    expect(css).toContain('prefers-reduced-motion');
  });

  it('renders PoppyBackground via CSS mask-image and public/poppy-bg.svg', () => {
    const poppy = fs.readFileSync(path.join(root, 'src/components/PoppyBackground.astro'), 'utf8');
    expect(poppy).toContain('mask-image');
    expect(fs.existsSync(path.join(root, 'public/poppy-bg.svg'))).toBe(true);
  });

  it('navigates between *.ana-catalina.com siblings in the same tab', () => {
    const dirs = ['src/layouts', 'src/components'];
    const siblingBlankRegex = /href=["']https:\/\/(?:[a-z0-9-]+\.)?ana-catalina\.com[^"']*["'][^>]*target=["']_blank["']/;
    for (const dir of dirs) {
      const fullDir = path.join(root, dir);
      for (const file of fs.readdirSync(fullDir)) {
        if (!file.endsWith('.astro')) continue;
        const content = fs.readFileSync(path.join(fullDir, file), 'utf8');
        expect(siblingBlankRegex.test(content), `${dir}/${file} should not use target="_blank" for *.ana-catalina.com`).toBe(false);
      }
    }
  });
});
