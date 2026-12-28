const { expect } = require("@playwright/test")

class LoginInValidUserPass{

    constructor(page)
    {
        this.page = page
        this.login = page.getByRole("link", { name: "Log in" })
        this.modal = page.locator(".modal-content")
        this.uname = this.modal.locator("#loginusername")
        this.password = this.modal.locator("#loginpassword")
        this.loginBtn = this.modal.getByRole("button", { name: "Log in" })
    }

    async invalidUserInvalidPass()
    {
                await this.login.click()
                //await expect(this.modal).toBeVisible()

                await this.uname.fill("userdemo2525")
                await this.password.fill("userdemo2564")
                const dialogPromise = this.page.waitForEvent('dialog')
                await this.loginBtn.click()
                const dialog = await dialogPromise
                expect(await dialog.message()).toBe("User does not exist.")
                await dialog.accept()
    }

}

module.exports = LoginInValidUserPass