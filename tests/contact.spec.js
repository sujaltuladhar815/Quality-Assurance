import { test } from '@playwright/test';
import { LoginPage } from '../page-object/login.po.js';
const testData = require('../fixtures/login.fixtures.json');
import { ContactPage } from '../page-object/contact.po.js';
const contactTestData = require('../fixtures/contact.fixtures.json');
const { authenticateUser, createEntity, getEntity, deleteEntity } = require('../utils/helper.spec.js');

test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await page.goto('/');
    await login.login(testData.validUser.Email, testData.validUser.Password);
    await login.verifyValidLogin();

});
test.describe('Contact testcases', () => {
    test('Contact Add Test', async ({ page }) => {
        const contactData = contactTestData.contact;
        const contact = new ContactPage(page);
        await contact.contactAdd(
            contactData.firstName,
            contactData.lastName,
            contactData.dateOfBirth,
            contactData.email,
            contactData.phone,
            contactData.address,
            contactData.city,
            contactData.state,
            contactData.postal,
            contactData.country
        );

        await contact.viewContact(
            contactData.firstName,
            contactData.lastName
        );

        await contact.validateContactCreated(
            contactData.firstName,
            contactData.lastName,
            contactData.dateOfBirth,
            contactData.email,
            contactData.phone,
            contactData.address,
            contactData.city,
            contactData.state,
            contactData.postal,
            contactData.country
        );
        const id = await getEntity(accessToken, '/contacts', '200', { request });


        await deleteEntity(accessToken, `/contacts/${id}`, { request });

    });


    test.only('Contact Edit Test', async ({ page, request }) => {
        const Data = {
            firstName: "Yachu",
            lastName: "Maharjan",
            dob: "2004-01-01",
            email: "yachu@gmail.com",
            phone: "9876512345",
            address: "Kathmandu",
            city: "Kathmandu",
            state: "Bagmati",
            postal: "12345",
            country: "Nepal"
        };

        const contact = new ContactPage(page);

        const accessToken = await authenticateUser(testData.validUser.Email, testData.validUser.Password, { request });
        await createEntity(Data, accessToken, '/contacts', { request });
        await page.reload();

        await contact.viewContact(Data.firstName, Data.lastName);

        await contact.contactEdit({
            ...Data,
            lastName: contactTestData.editContact.lastName
        });

        await contact.validateContactEdited(
            Data.firstName,
            contactTestData.editContact.lastName
        );
        const id = await getEntity(accessToken, '/contacts', '200', { request });

        await deleteEntity(accessToken, `/contacts/${id}`, { request });
    });

    test('Contact Delete Test', async ({ page, request }) => {
        const Data = {
            firstName: "Yachu",
            lastName: "Maharjan",
            dob: "2004-01-01",
            email: "yachu@gmail.com",
            phone: "9876512345",
            address: "Kathmandu",
            city: "Kathmandu",
            state: "Bagmati",
            postal: "12345",
            country: "Nepal"
        };

        const contact = new ContactPage(page);

        const accessToken = await authenticateUser(testData.validUser.Email, testData.validUser.Password, { request });
        await createEntity(Data, accessToken, '/contacts', { request });
        await page.reload();

        await contact.viewContact(Data.firstName, Data.lastName);
        const id = await getEntity(accessToken, '/contacts', '200', { request });

        await contact.deleteContact();
    });
});