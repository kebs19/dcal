// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// TROQUE pelo endereço do seu repositório no GitHub
const REPO = 'https://github.com/kebs19/dcal';

export default defineConfig({
  integrations: [
    starlight({
      title: 'DisplayCAL',
      logo: { src: './src/assets/logo.png', alt: '' },
      customCss: ['./src/styles/custom.css'],
      /* Logo na altura do nome do site */
.site-title img { height: 1.5em; width: auto; }
      components: { Footer: './src/components/Footer.astro' },
      locales: { root: { label: 'Português (Brasil)', lang: 'pt-BR' } },
      social: [{ icon: 'github', label: 'GitHub', href: REPO }],
      // Mostra o link "Editar página", que abre o arquivo no GitHub
      editLink: { baseUrl: `${REPO}/edit/main/` },
      sidebar: [
        { label: 'Início', link: '/' },
        { label: 'Guias', items: [{ autogenerate: { directory: 'guias' } }] },
      ],
    }),
  ],
});
