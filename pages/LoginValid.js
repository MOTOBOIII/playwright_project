const { expect } = require("@playwright/test")

class LoginValid
{
    constructor(page)
    {
        this.page = page
        this.signUp = page.getByRole("link", { name: "Log in" })
        this.modal = page.locator("#logInModal")
        this.uname = this.modal.locator("#loginusername")
        this.password = this.modal.locator("#loginpassword")
        this.loginBtn = this.modal.getByRole("button", { name: "Log in" })
        this.userid = page.locator(".navbar-nav.ml-auto").locator("#nameofuser")
        this.logout = page.getByRole("link",{name:"Log out"})
    }

    async validLogin(username,pass)
    {
        await this.signUp.click()
        await expect(this.modal).toBeVisible()
        await this.uname.fill(username)
        await this.password.fill(pass)
        await this.loginBtn.click()

        expect(await this.userid).toHaveText(`Welcome ${username}`,
            {
                timeout:20*1000
            }
        )
        
    }

    async logOut()
    {
         await expect(this.logout).toBeVisible({
            timeout:30*1000
        })
        await this.logout.click()
    }



}

module.exports = LoginValid