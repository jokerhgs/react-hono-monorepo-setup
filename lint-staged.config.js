module.exports = {
    'client/**/*.{js,jsx,ts,tsx}': [
        'pnpm -C client lint',
        'pnpm -C client format'
    ],
    'server/**/*.{js,jsx,ts,tsx}': [
        'pnpm -C server lint',
        'pnpm -C server format'
    ],
    '**/*.{json,md,css,scss}': [
        'pnpm exec prettier --write'
    ],
};
