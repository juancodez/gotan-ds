/**
 * Style Dictionary 4.x config.
 * Reads ../tokens.json (DTCG format shipped with GOTAN DS v1.0.0) and emits CSS custom properties.
 */

export default {
  source: ['../tokens.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/tokens/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            selector: ':root',
            outputReferences: false,
          },
        },
      ],
    },
  },
  log: { verbosity: 'default' },
};
