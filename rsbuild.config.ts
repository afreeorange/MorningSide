import { defineConfig } from '@rsbuild/core';
export default defineConfig(({ command }) => {
  const standalone = command === 'build';
  return {
    source: { entry: { LowSteps: './src/index.ts' } },
    html: {
      template: './src/index.html',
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
