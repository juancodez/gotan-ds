import type { Preview } from '@storybook/react';
import '../src/tokens/tokens.css';
import '../src/components/components.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    backgrounds: {
      default: 'GOTAN warm',
      values: [
        { name: 'GOTAN warm', value: 'var(--color-neutral-50, #F8F3EF)' },
        { name: 'Surface base', value: 'var(--color-base-white, #FFFFFF)' },
        { name: 'Surface inverse', value: 'var(--color-neutral-900, #17120F)' },
      ],
    },
    layout: 'centered',
  },
};

export default preview;
