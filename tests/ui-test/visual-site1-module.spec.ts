import { test, expect } from "../../fixtures/hooks-fixture";
import loginData from "../../data/ui-data/login-module-data.json"; //import name can be any name location matters


test("Visual test for logo and left side menu ", { tag: ['@UI','@visual'] }, async ({ gotoUrl, loginPage, commonUtils, leftNavigationPage }) => {
    test.slow();
    //const username = commonUtils.decryptData(process.env.USER_NAME!);
    //const password = commonUtils.decryptData(process.env.PASSWORD!);
    //await loginPage.loginSite(username, password);
    await expect(leftNavigationPage.orangeHRMLogo).toHaveScreenshot('OrangeHRMLogo.png', { maxDiffPixelRatio: 0.3, maxDiffPixels: 5000 });
    await expect(leftNavigationPage.leftSideNavi).toHaveScreenshot('LeftNavMenu.png', { maxDiffPixelRatio: 0.3, maxDiffPixels: 5000 });
})

