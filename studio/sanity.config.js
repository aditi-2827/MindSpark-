import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';

export default defineConfig({
  name: 'default',
  title: 'MindSpark',

  // Set these in studio/.env  (see studio/.env.example)
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'YOUR_PROJECT_ID',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.documentTypeListItem('gkEntry').title('General Knowledge'),
            S.documentTypeListItem('polityEntry').title('Indian Polity'),
            S.documentTypeListItem('mythEntry').title('Mythology'),
            S.divider(),
            S.documentTypeListItem('quizQuestion').title('Quiz Questions'),
            S.documentTypeListItem('spark').title('Sparks (homepage facts)'),
          ]),
    }),
    visionTool(),
  ],

  schema: { types: schemaTypes },
});
