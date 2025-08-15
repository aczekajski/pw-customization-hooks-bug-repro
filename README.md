Node version: 22.15.1

These commands work fine (proving that the loader is written correctly):
```
node --experimental-transform-types --import ./app/register-less-loader.mjs ./app/test1.ts
node --experimental-transform-types --import ./app/register-less-loader.mjs ./app/test2.ts
node --experimental-transform-types --import ./app/register-less-loader.mjs ./app/test3.ts
```

Running Playwright with additional loader:
```
NODE_OPTIONS='--import ./app/register-less-loader.mjs' npx playwright test
```
