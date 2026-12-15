import { defineConfig } from 'clearify';

export default defineConfig({
  name: 'Brain Core',
  // Only docs/public is published, here and on the docs.lumitra.co hub.
  docsDir: './docs/public',
  hubProject: {
    hubUrl: 'https://docs.lumitra.co',
    hubName: 'Lumitra Docs',
    description: 'Shared infrastructure: auth, crypto, errors, types',
    status: 'active',
    icon: '🧠',
    tags: ['infrastructure', 'shared'],
    group: 'Libraries and tools',
  },
});
