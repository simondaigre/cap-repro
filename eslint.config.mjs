import js from '@eslint/js';
import vueTsEslintConfig from '@vue/eslint-config-typescript';
import pluginVue from 'eslint-plugin-vue';

export default [
  ...pluginVue.configs['flat/essential'],
  js.configs.recommended,
  ...vueTsEslintConfig(),
  {
    ignores: [
      '**/.DS_Store',
      '**/node_modules',
      'coverage',
      'dist',
      'ios',
      'android',
      '**/.env.local',
      '**/.env.*.local',
      '**/npm-debug.log*',
      '**/yarn-debug.log*',
      '**/yarn-error.log*',
      '**/pnpm-debug.log*',
      '**/.idea',
      '**/.vscode',
      '**/*.suo',
      '**/*.ntvs*',
      '**/*.njsproj',
      '**/*.sln',
      '**/*.sw?',
    ],
  },
  {
    rules: {
      'no-console': 'off',
      'no-debugger': 'off',
      'vue/no-deprecated-slot-attribute': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      'vue/component-name-in-template-casing': ['error', 'kebab-case'],
    },
  },
];
