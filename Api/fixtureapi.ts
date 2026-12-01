import { test as base, expect, request as playwrightRequest } from '@playwright/test';
import { ApiClient } from './ApiClient.js';
import { LoginResponse } from './types.js';

const BASE_URL = process.env.API_BASE_URL || 'https://conduit-api.bondaracademy.com/api';
const USER_CREDENTIALS = {
  email: process.env.TEST_EMAIL || 'mudaseer30@gmail.com',
  password: process.env.TEST_PASSWORD || 'vaayoo123',
};

type MyFixtures = {
  api: ApiClient;
};

export const test = base.extend<MyFixtures>({
  api: async ({}, use) => {
    // Setup: Create context, initialize client, and authenticate
    const apiContext = await playwrightRequest.newContext();
    const client = new ApiClient(apiContext, BASE_URL);

    const loginData = await client.post<LoginResponse>(
      '/users/login',
      { user: USER_CREDENTIALS },
      200
    );
    client.setToken(loginData.user.token);
    console.log(loginData.user.token);

    // Hand the ready-to-use `api` instance to the test
    await use(client);

    // Teardown: Automatically runs after the test finishes
   await apiContext.dispose({ reason: 'Test suite teardown complete' })
  },
});

export { expect };
