const { expect} = require("@playwright/test")

class LoginInValidUser{
    constructor(page)
    {
        this.page = page
        this.signUp = page.getByRole("link", { name: "Log in" })
        this.modal = page.locator("#logInModal")
        this.uname = this.modal.locator("#loginusername")
        this.password = this.modal.locator("#loginpassword")
        this.loginBtn = this.modal.getByRole("button", { name: "Log in" })
    }
    
    async invalidUserLogin(pass)
    {
        await this.signUp.click()
        await expect(this.modal).toBeVisible()
        await this.uname.fill("wronguser12")
        await this.password.fill(pass)
    
        const dialogPromise = this.page.waitForEvent('dialog')
        await this.loginBtn.click()
        const dialog = await dialogPromise
        expect(await dialog.message()).toBe("User does not exist.")
        await dialog.accept()

    }
}
module.exports = LoginInValidUser