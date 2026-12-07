import { test } from '../fixture.js';

test('first test', async ({ api }) => {
    
const response = await api.path('/articles').
params({ limit: 5, offset: 0 })
.getrequest()
    console.log(response);
})