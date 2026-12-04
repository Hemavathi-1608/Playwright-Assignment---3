import { test } from '@playwright/test';

test.describe('HomePage Testcases', () => {

    test.beforeAll('HomePage Test Setup', () => {
        console.log('HomePage Test Setup');
    });

    test.beforeEach('Runs before each HomePage test', () => {
        console.log('Runs before each HomePage test');
    });

    test('HomePage Test1', () => {
        console.log('HomePage Test1 is running');
    });

    test('HomePage Test2', () => {
        console.log('HomePage Test2 is running');
    });

    test('HomePage Test3', () => {
        console.log('HomePage Test3 is running');
    });

    test.afterEach('Runs after each HomePage test', () => {
        console.log('Runs after each HomePage test');
    });

    test.afterAll('HomePage Test Teardown', () => {
        console.log('HomePage Test Teardown');
    });

});