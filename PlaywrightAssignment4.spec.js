import { test, expect } from '@playwright/test';

const url = 'https://www.tutorialspoint.com/selenium/practice/alerts.php';

test('Simple Alert Handle', async ({ page }) => {

    await page.goto(url);

    page.once('dialog', async (dialog) => {

        console.log('Alert Message: ' + dialog.message());
        console.log('Alert Type: ' + dialog.type());

        expect(dialog.type()).toBe('alert');

        await dialog.accept();
    });

    await page.locator('button').nth(0).click();

});


test('Confirm Alert Handle', async ({ page }) => {

    await page.goto(url);

    page.once('dialog', async (dialog) => {

        console.log('Alert Message: ' + dialog.message());
        console.log('Alert Type: ' + dialog.type());

        expect(dialog.type()).toBe('confirm');

        await dialog.dismiss();
    });

    await page.locator('button').nth(2).click();

});


test('Prompt Alert Handle', async ({ page }) => {

    await page.goto(url);

    page.once('dialog', async (dialog) => {

        console.log('Alert Message: ' + dialog.message());
        console.log('Alert Type: ' + dialog.type());

        expect(dialog.type()).toBe('prompt');

        await dialog.accept('Hello');
    });

    await page.locator('button').nth(3).click();

});