import { defineConfig } from 'vitest/config';

// Coverage com threshold medido (ratchet, baseline A81): os números
// abaixo são o piso medido no nascimento; subir, nunca descer.
// Meta registrada em docs/MATRIZ-TESTES.md.
export default defineConfig({
  test: {
    include: ['tests/**/*.test.js'],
    environment: 'node',
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.js', 'src/ui.js'],
      reporter: ['text', 'json-summary'],
      thresholds: { lines: 90, functions: 78, branches: 82, statements: 86 },
    },
  },
});
