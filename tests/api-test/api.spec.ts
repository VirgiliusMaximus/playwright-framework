import {test, expect} from "@playwright/test"
test("test3", async ({request}) => {
    const response_obj = await request.get('https://api.restful-api.dev/objects');
    const res_json = await response_obj.json();
    console.log("Response:" + JSON.stringify(res_json));
    expect(response_obj.status()).toBe(200);
});