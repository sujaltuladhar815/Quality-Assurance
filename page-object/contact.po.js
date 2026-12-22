const { expect } = require('@playwright/test');

exports.ContactPage = class ContactPage {
    constructor(page) {
        this.page = page;
        this.addContact = '//button[@id="add-contact"]';
        this.firstName = '#firstName';
        this.lastName = '#lastName';
        this.dob = '#birthdate';
        this.email = '//input[@id="email"]';
        this.phone = '//input[@id="phone"]';
        this.address = '//input[@placeholder="Address 1"]';
        this.city = '//input[@placeholder="City"]';
        this.state = '//input[@placeholder="State or Province"]';
        this.postal = '//input[@placeholder="Postal Code"]';
        this.country = '//input[@placeholder="Country"]';
        this.Save = '//button[@id="submit"]';
        this.savedFirstName = '//span[@id="firstName"]';
        this.savedLastName = '//span[@id="lastName"]';
        this.savedDOB = '//span[@id="birthdate"]';
        this.savedEmail = '//span[@id="email"]';
        this.savedPhone = '//span[@id="phone"]';
        this.savedAddress = '//span[@id="street1"]';
        this.savedCity = '//span[@id="city"]';
        this.savedState = '//span[@id="stateProvince"]';
        this.savedPostal = '//span[@id="postalCode"]';
        this.savedCountry = '//span[@id="country"]';
        this.viewCreatedContact = '//th[contains(text(),"Name")]//following::td[2]';
        this.editContact = '//button[@id="edit-contact"]';
        this.delContact = '#delete';
    }

    async contactAdd(firstName, lastName, dateOfBirth, email, phone, address, city, state, postal, country) {
        await this.page.locator(this.addContact).click();
        await this.page.locator(this.firstName).fill(firstName);
        await this.page.locator(this.lastName).fill(lastName);
        await this.page.locator(this.dob).fill(dateOfBirth);
        await this.page.locator(this.email).fill(email);
        await this.page.locator(this.phone).fill(phone);
        await this.page.locator(this.address).fill(address);
        await this.page.locator(this.city).fill(city);
        await this.page.locator(this.state).fill(state);
        await this.page.locator(this.postal).fill(postal);
        await this.page.locator(this.country).fill(country);
        await this.page.locator(this.Save).click();
        await expect(this.page.getByRole('heading', { name: 'Contact List' })).toBeVisible({ timeout: 10000 });
    }

    async validateContactCreated(firstName, lastName, dateOfBirth, email, phone, address, city, state, postal, country) {
        await expect(this.page.locator(this.savedFirstName)).toHaveText(firstName);
        await expect(this.page.locator(this.savedLastName)).toHaveText(lastName);
        await expect(this.page.locator(this.savedDOB)).toHaveText(dateOfBirth);
        await expect(this.page.locator(this.savedEmail)).toHaveText(email);
        await expect(this.page.locator(this.savedPhone)).toHaveText(phone);
        await expect(this.page.locator(this.savedAddress)).toHaveText(address);
        await expect(this.page.locator(this.savedCity)).toHaveText(city);
        await expect(this.page.locator(this.savedState)).toHaveText(state);
        await expect(this.page.locator(this.savedPostal)).toHaveText(postal);
        await expect(this.page.locator(this.savedCountry)).toHaveText(country);
    }

    async viewContact(firstName, lastName) {
        const contactRow = this.page.getByRole('row').filter({ hasText: `${firstName} ${lastName}` }).first();
        await expect(contactRow).toBeVisible();
        await contactRow.click();
        await expect(this.page.getByRole('heading', { name: 'Contact Details' })).toBeVisible();
    }

    async contactEdit(contactData) {
        await this.page.locator(this.editContact).click();
        // wait for the form to load, otherwise it overwrites what we type
        await expect(this.page.locator(this.firstName)).toHaveValue(contactData.firstName);
        await this.page.locator(this.firstName).fill(contactData.firstName);
        await this.page.locator(this.lastName).clear();
        await this.page.locator(this.lastName).fill(contactData.lastName);
        await this.page.getByRole('textbox', { name: 'Date of Birth:' }).fill(contactData.birthdate);
        await this.page.locator(this.email).fill(contactData.email);
        await this.page.locator(this.phone).fill(contactData.phone);
        await this.page.getByRole('textbox', { name: 'Street Address 1:' }).fill(contactData.street1);
        await this.page.getByRole('textbox', { name: 'City:' }).fill(contactData.city);
        await this.page.getByRole('textbox', { name: 'State or Province:' }).fill(contactData.stateProvince);
        await this.page.getByRole('textbox', { name: 'Postal Code:' }).fill(contactData.postalCode);
        await this.page.getByRole('textbox', { name: 'Country:' }).fill(contactData.country);
        await this.page.locator(this.Save).click();
        await expect(this.page.getByRole('heading', { name: 'Contact Details' })).toBeVisible();
    }

    async validateContactEdited(firstName, lastName) {
        await expect(this.page.locator(this.savedFirstName)).toHaveText(firstName);
        await expect(this.page.locator(this.savedLastName)).toHaveText(lastName);
    }

    async deleteContact() {
        await expect(this.page.locator(this.savedFirstName)).not.toBeEmpty();
        this.page.once('dialog', async dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            await dialog.accept();
        });
        await this.page.locator(this.delContact).click();
        await expect(this.page.getByRole('heading', { name: 'Contact List' })).toBeVisible();
    }
}