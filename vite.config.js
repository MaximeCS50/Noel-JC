const n = 'assets/[hash]';
export default { base: './', build: { target: 'es2020', assetsInlineLimit: 0, chunkSizeWarningLimit: 900, rolldownOptions: { output: { entryFileNames: n + '.js', chunkFileNames: n + '.js', assetFileNames: n + '[extname]' } } }, server: { host: 'localhost', port: 5180, hmr: false } };
