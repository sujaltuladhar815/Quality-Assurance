import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-object/login.po.js';
import { ContactPage } from '../page-object/contact.po.js';
const contactTestData = require('../fixtures/contact.fixtures.json');
const { createEntity, deleteEntity } = require('../utils/helper.spec.js');

// find the id of the contact made by this test, not just the first one in the list
async function getContactId(request, accessToken, firstName) {
    const response = await request.get('/contacts', {
        headers: { Authorization: `Bearer ${accessToken}` },
    });
    const contacts = await response.json();
    return contacts.find(contact => contact.firstName === firstName)?._id;
}

// unique name, so tests running in parallel do not clash
const uniqueName = (name) => name + Math.random().toString(36).slice(2, 8);

let accessToken;

// every test gets its own new user, so it does not depend on a shared account
test.beforeEach(async ({ page, request }) => {
    const user = {
        email: `qa_${Date.now()}_${Math.random().toString(36).slice(2, 8)}@test.com`,
        password: 'Test@12345',
    };

    const response = await request.post('/users', {
        data: { firstName: 'QA', lastName: 'User', ...user },
    });
    expect(response.status()).toBe(201);
    accessToken = (await response.json()).token;

    const login = new LoginPage(page);
    await page.goto('/');
    await login.login(user.email, user.password);
    await login.verifyValidLogin();
});

test.afterEach(async ({ request }) => {
    await request.delete('/users/me', {
        headers: { Authorization: `Bearer ${accessToken}` },
    });
});

test.describe('Contact testcases', () => {
    test('Contact Add Test', async ({ page, request }) => {
        const contactData = { ...contactTestData.contactDetails, firstName: uniqueName(contactTestData.contactDetails.firstName) };
        const contact = new ContactPage(page);
        await contact.contactAdd(
            contactData.firstName,
            contactData.lastName,
            contactData.dob,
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
            contactData.dob,
            contactData.email,
            contactData.phone,
            contactData.address,
            contactData.city,
            contactData.state,
            contactData.postal,
            contactData.country
        );
        const id = await getContactId(request, accessToken, contactData.firstName);

        await deleteEntity(accessToken, `/contacts/${id}`, { request });

    });


    test('Contact Edit Test', async ({ page, request }) => {
        const Data = {
            firstName: uniqueName("Yachu"),
            lastName: "Maharjan",
            birthdate: "2004-01-01",
            email: "yachu@gmail.com",
            phone: "9876512345",
            street1: "Kathmandu",
            city: "Kathmandu",
            stateProvince: "Bagmati",
            postalCode: "12345",
            country: "Nepal"
        };

        const contact = new ContactPage(page);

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
        const id = await getContactId(request, accessToken, Data.firstName);

        await deleteEntity(accessToken, `/contacts/${id}`, { request });
    });

    test('Contact Delete Test', async ({ page, request }) => {
        const Data = {
            firstName: uniqueName("Yachu"),
            lastName: "Maharjan",
            birthdate: "2004-01-01",
            email: "yachu@gmail.com",
            phone: "9876512345",
            street1: "Kathmandu",
            city: "Kathmandu",
            stateProvince: "Bagmati",
            postalCode: "12345",
            country: "Nepal"
        };

        const contact = new ContactPage(page);

        await createEntity(Data, accessToken, '/contacts', { request });
        await page.reload();

        await contact.viewContact(Data.firstName, Data.lastName);
        await contact.deleteContact();

        // check that the contact is really deleted
        expect(await getContactId(request, accessToken, Data.firstName)).toBeUndefined();
    });
});