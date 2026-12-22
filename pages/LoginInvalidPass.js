const { expect} = require("@playwright/test")

class LoginInValidPass{
    constructor(page)
    {
        this.page = page
        this.signUp = page.getByRole("link", { name: "Log in" })
        this.modal = page.locator("#logInModal")
        this.uname = this.modal.locator("#loginusername")
        this.password = this.modal.locator("#loginpassword")
        this.loginBtn = this.modal.getByRole("button", { name: "Log in" })
    }
    
    async invalidPassLogin(username)
    {
        await this.signUp.click()
        await expect(this.modal).toBeVisible()
        await this.uname.fill(username)
        await this.password.fill("123")
    
        const dialogPromise = this.page.waitForEvent('dialog')
        await this.loginBtn.click()
        const dialog = await dialogPromise
        expect(await dialog.message()).toBe("Wrong password.")
        await dialog.accept()

    }
}
module.exports = LoginInValidPass