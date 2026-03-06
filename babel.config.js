module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@app': './app',
            '@config': './app/config',
            '@screens': './app/screens',
            '@components': './app/components',
            '@utils': './app/utils',
            '@actions': './app/actions',
            '@assets': './app/assets',
            '@data': './app/data',
          },
        },
      ],
    ],
  };
};
