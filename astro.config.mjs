// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// TROQUE pelo endereço do seu repositório no GitHub
const REPO = 'https://github.com/SEU-USUARIO/minha-wiki';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Minha Wiki',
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
