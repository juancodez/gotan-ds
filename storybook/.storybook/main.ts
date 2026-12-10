import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/stories/**/*.stories.@(ts|tsx|mdx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: { autodocs: 'tag' },
  typescript: { reactDocgen: 'react-docgen' },
  viteFinal: (config) => {
    if (process.env.STORYBOOK_BASE) config.base = process.env.STORYBOOK_BASE;
    return config;
  },
};

export default config;
