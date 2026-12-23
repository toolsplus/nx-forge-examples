const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');

/**
 * @type{import('webpack').Configuration}
 */
module.exports = {
  output: {
    path: join(__dirname, 'dist'),
    clean: true,
  },
  devServer: {
    // `nx tunnel` serves the app on the tunnel port from the Forge manifest.
    port: 4200,
  },
  plugins: [
    new NxAppWebpackPlugin({
      target: 'web',
      compiler: 'babel',
      main: './src/main.tsx',
      index: './src/index.html',
      // Forge serves UI Kit resources under a path prefix: load scripts with relative paths.
      baseHref: false,
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets'],
      outputHashing: process.env['NODE_ENV'] === 'production' ? 'all' : 'none',
      optimization: process.env['NODE_ENV'] === 'production',
    }),
  ],
};
