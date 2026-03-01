module.exports = {
    'client/**/*.{js,jsx,ts,tsx}': [
        'pnpm -C client exec eslint --fix',
        'pnpm -C client exec prettier --write',
    ],
    'server/**/*.{js,jsx,ts,tsx}': [
        'pnpm -C server exec eslint --fix',
        'pnpm -C server exec prettier --write',
    ],
    '**/*.{json,md,css,scss}': ['pnpm exec prettier --write'],
};
