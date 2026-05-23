import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: './openapi/gitea.openapi.json',
  output: {
    path: './src/api/generated',
    format: 'prettier',
    clean: true,
  },
  plugins: [
    '@hey-api/client-fetch',
    '@hey-api/sdk',
    '@hey-api/typescript',
    '@tanstack/react-query', // generates query/mutation options ready for TanStack Query
  ],
});
