import {test as base} from '@playwright/test';
import { RequestHandler } from './Utils/request-handler.js';


export type TestFixtures = {
  api: RequestHandler;


};
export const test = base.extend<TestFixtures>({
  api: async ({ request }, use) => {
    const baseUrl = 'https://conduit-api.bondaracademy.com/api';
    const api = new RequestHandler(request, baseUrl);
    await use(api);
  } 
  })