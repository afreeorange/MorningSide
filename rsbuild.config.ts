import { defineConfig } from '@rsbuild/core';
import pkg from './package.json' with { type: 'json' };
export default defineConfig(({ command }) => {
  const standalone = command === 'build';
  return {
    source: { entry: { LowSteps: './src/index.ts' } },
    html: {
      template: './src/index.html',
      templateParameters: { appVersion: pkg.version },
      title: 'Four Seasons at Columbia',
      inject: 'body',
    },
    output: {
      filename: { html: 'index.html' },
      assetPrefix: './',
      inlineStyles: standalone,
      dataUriLimit: 10 * 1024 * 1024,
    },
    splitChunks: false,
    tools: {
      rspack: {
        module: {
          rules: [
            { test: /\.glsl$/, type: 'asset/source' },
            { test: /\.bin$/, type: 'asset/inline' },
          ],
        },
      },
    },
  };
});
