import { defineConfig } from '@marlinjai/clearify';

export default defineConfig({
  name: 'Brain Core',
  // Only docs/public is published, here and on the docs.lumitra.co hub.
  docsDir: './docs/public',
  siteUrl: 'https://docs.lumitra.co',
  sections: [{ label: 'Documentation', docsDir: './docs/public', basePath: '/brain-core' }],
  hubProject: {
    hubUrl: 'https://docs.lumitra.co',
    hubName: 'Lumitra Docs',
    description: 'Shared building blocks for Brain services on Hono: auth, crypto, errors, types',
    status: 'active',
    icon: '🧠',
    tags: ['infrastructure', 'shared'],
    group: 'Libraries and tools',
  },
});
