import type { StorybookConfig } from '@storybook/react-vite';
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    {
      name: '@chromaui/addon-visual-tests',
      options: {
        projectId: 'Project:5fa3f227c1c504002259feba',
        projectToken: '34bi59t1stm',
      },
    },
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};
export default config;
