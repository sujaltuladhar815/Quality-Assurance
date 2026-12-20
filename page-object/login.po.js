const {expect} = require('@playwright/test');

exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = '#email';
        this.passwordInput = '//input[@id="password"]';
        this.submitButton = '//button[@id="submit"]';
        this.logOut = '//button[@id="logout"]';
        this.loginValidation = '//p[contains(text(),"Click on any contact to view the Contact Details")]';
        this.alertMessage = '//span[@id="error"]';
    }

    async login(email, password) {
        await this.page.locator(this.emailInput).fill(email);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.submitButton).click();
    } 
    
    async verifyValidLogin() {
        const LoginValidation = await this.page.locator(this.loginValidation);
        await this.page.waitForTimeout(2000);
        await expect (this.page.locator(this.logOut));
        await expect (LoginValidation).toHaveText('Click on any contact to view the Contact Details');
    }

    async verifyInvalidLogin() {
        const InvalidLogin = await this.page.locator(this.alertMessage);
        await expect (InvalidLogin).toHaveText('Incorrect username or password');
    }
}