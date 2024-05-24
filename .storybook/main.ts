import type { StorybookConfig } from '@storybook/react-vite';
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],

  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    {
      name: '@chromatic-com/storybook',
      // Use when testing VTA against staging
      // options: {
      //   configFile: './staging-chromatic.config.json',
      // },
    },
  ],

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};
export default config;
