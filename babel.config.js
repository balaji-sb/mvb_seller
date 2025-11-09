module.exports = {
  presets: ['module:@react-native/babel-preset'],
  env: {
    production: {
      plugins: ['react-native-paper/babel'],
    },
  },
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'], // Specify your source root
        alias: {
          '@components': './src/components',
          '@screens': './src/screens',
          '@utils': './src/utils',
          '@assets': './src/assets',
          '@hooks': './src/hooks',
          '@navigation': './src/navigation',
          '@entity': './src/entity',
          '@services': './src/services',
          '@routes': './src/routes',
          '@themes': './src/themes',
          '@context': './src/context',
          '@redux': './src/redux',
          '@localization': './src/localization',
          '@mock': './src/mock',
          // Add more aliases as needed
        },
      },
    ],
  ],
};
