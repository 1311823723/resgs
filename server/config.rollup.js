import terser from '@rollup/plugin-terser';

export default {
    input: `./build/index.js`,
    output: {
        file: `./server.js`,
        format: 'cjs',
        plugins: [terser()]
    }
};