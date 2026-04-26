import { fileURLToPath } from 'url';
import { dirname } from 'path';
import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import type { Configuration } from 'webpack';
import type { Configuration as DevServerConfiguration } from 'webpack-dev-server';

const config: Configuration & { devServer?: DevServerConfiguration } = {
  entry: './src/main.tsx',

  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    publicPath: '/',
    clean: true,
  },

  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
    // Mirror tsconfig paths so absolute imports work at runtime
    alias: {
      // lib: path.resolve(__dirname, 'src/lib'),
      // contexts: path.resolve(__dirname, 'src/contexts'),
      // modules: path.resolve(__dirname, 'src/modules'),
      // components: path.resolve(__dirname, 'src/components'),
      // queries: path.resolve(__dirname, 'src/queries'),
      // utils: path.resolve(__dirname, 'src/utils'),
      // stores: path.resolve(__dirname, 'src/stores'),
      // hooks: path.resolve(__dirname, 'src/hooks'),
      // pages: path.resolve(__dirname, 'src/pages'),
      // layouts: path.resolve(__dirname, 'src/layouts'),
      // data: path.resolve(__dirname, 'src/data'),
      // '@contently/toolkit': path.resolve(__dirname, '../../packages/toolkit/src/index.ts'),
    },
  },

  module: {
    rules: [
      {
        test: /\.(ts|tsx|js|jsx)$/, // Ensure it picks up all variations
        include: [
          path.resolve(__dirname, 'src'),
          path.resolve(__dirname, '../../packages'), // Include your shared packages
        ],
        use: {
          loader: 'babel-loader',
          options: {
            rootMode: 'upward', // Ensures Babel looks for the root babel.config.js
            presets: [
              [
                '@babel/preset-env',
                { targets: { browsers: 'last 2 versions' } },
              ],
              ['@babel/preset-react', { runtime: 'automatic' }], // 'automatic' is standard for React 17+
              '@babel/preset-typescript',
            ],
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html',
    }),
  ],

  devServer: {
    port: 3500,
    historyApiFallback: true, // lets React Router handle all routes
    proxy: [
      {
        context: ['/graphql', '/api'],
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    ],
  },
}

export default config;
