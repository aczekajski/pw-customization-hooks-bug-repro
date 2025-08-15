import { register } from 'node:module';
console.log('registering less loader', process.pid);
register('./less-loader.mjs', import.meta.url);
