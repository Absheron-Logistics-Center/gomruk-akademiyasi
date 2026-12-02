import { AsyncLocalStorage } from 'node:async_hooks';

const context = new AsyncLocalStorage();

export const runForApp = (app, callback) => context.run(app, callback);
export const currentApp = () => context.getStore() === 'asestati' ? 'asestati' : 'akademiyasi';
export const appBasePath = () => `/${currentApp()}`;
