
const { expect } = require('@playwright/test');

class Cancel {
    constructor(page) {
        this.page = page
        this.signUp = page.getByRole("link", { name: "Sign up" })
        this.modal = page.locator("#signInModal")
        this.uname = this.modal.locator("#sign-username")
        this.password = this.modal.locator("#sign-password")
        this.cancelBtn = this.modal.getByRole("button", { name: "Close" }).nth(1)
    }

    async sCancel(username,pass) {
        await this.signUp.click();

        await expect(this.modal).toBeVisible();

        await this.uname.fill(username);
        await this.password.fill(pass);

        await this.cancelBtn.click();

    }
}

module.exports = Cancel;
