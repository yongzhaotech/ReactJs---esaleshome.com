const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');

module.exports = {
  plugins: [
    {
      plugin: require('craco-less'),
    },
  ],
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.module.rules.push({
        test: /\.m?js$/,
        include: /node_modules[\\/]@babel[\\/]runtime-corejs2[\\/]helpers[\\/]esm/,
        resolve: {
          fullySpecified: false,
        },
      });

      webpackConfig.output.publicPath = 'https://react.laoye-frontend.ca/ads/';

      webpackConfig.plugins.push(
        new ModuleFederationPlugin({
          name: 'advertise_app',
          dts: true,
          filename: 'remoteEntry.js',
          exposes: {
            './AdvertiseList': './src/federation/RemoteAdvertiseList',
          },
          shared: {
            react: {
              singleton: true,
              requiredVersion: '^19.3.1',
            },
            'react-dom': {
              singleton: true,
              requiredVersion: '^19.3.1',
            },
          },
        })
      );

      return webpackConfig;
    },
  },
};
