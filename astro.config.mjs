import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
export default defineConfig({
  site: 'https://Garam-Leee.github.io',
  base: '/study-notes',
  integrations: [
    starlight({
      title: 'Study Notes',
      description: '대학 전공 실습을 수업 순서대로 기록하는 학습 노트',
      locales: { root: { label: '한국어', lang: 'ko' } },
      customCss: ['./src/styles/fonts.css', './src/styles/design-tokens.css', './src/styles/custom.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Garam-Leee/study-notes' }],
      sidebar: [
        { label: '학습 기록', link: '/' },
        { label: '2026 겨울학기', items: [
          { label: '디지털공학및실습', items: [
            { label: '과목 개요', link: '/2026-winter/digital-engineering/' },
            { label: '1주차 · 기초 계측 및 회로', link: '/2026-winter/digital-engineering/week-01/' },
          ] },
        ] },
        { label: '참고 자료', items: [{ label: '핵심 공식', link: '/reference/formulas/' }] },
      ],
      editLink: { baseUrl: 'https://github.com/Garam-Leee/study-notes/edit/main/' },
    }),
    react(),
  ],
});