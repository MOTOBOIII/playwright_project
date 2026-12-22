const {expect} = require('@playwright/test')
class Signup{
    constructor(page){
        this.page = page
        this.signUp = page.getByRole("link", { name: "Sign up" })
        this.username = page.getByLabel("Username:")
        this.password = page.getByLabel("Password:")
        this.signUpBtn = page.getByRole("button",{name:"Sign up"})
    }

    async goTo(){
        await this.page.goto("https://www.demoblaze.com/")
    }

    async sData(username,pass)
    {
        await this.signUp.click()
        await this.username.fill(username)
        await this.password.fill(pass)

        const dialogPromise = this.page.waitForEvent('dialog')
        await this.signUpBtn.click()
        const dialog = await dialogPromise
        expect(await dialog.message()).toBe("Sign up successful.")
        await dialog.accept()

        console.log("Successfully Registered")

    }

    

}
module.exports = Signup