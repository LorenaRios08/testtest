const path = require('path');

module.exports = {
  mode: process.env.NODE_ENV || 'development',
  entry: './src/webview/renderer.ts',
  output: {
    filename: 'renderer.js',
    path: path.resolve(__dirname, 'src', 'webview'),
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  module: {
    rules: [
      { test: /\.ts$/, use: 'ts-loader', exclude: /node_modules/ }
    ]
  },
  devtool: 'source-map'
};
