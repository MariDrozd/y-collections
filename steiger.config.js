import { defineConfig } from 'steiger';
import fsd from '@feature-sliced/steiger-plugin';

//TODO временное изменени, пагинация нужна и в другой пейдже
// export default defineConfig([...fsd.configs.recommended]);

export default defineConfig([
  ...fsd.configs.recommended,
  {
    files: ['./src/entities/collection/**'],
    rules: {
      'fsd/insignificant-slice': 'off',
    },
  },
]);
