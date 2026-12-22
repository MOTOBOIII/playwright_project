const { expect } = require("@playwright/test")

class AddToCartAny{
    constructor(page)
    {
        this.page = page
        this.login = page.getByRole("link", { name: "Log in" })
        this.modal = page.locator("#logInModal")
        this.uname = this.modal.locator("#loginusername")
        this.password = this.modal.locator("#loginpassword")
        this.loginBtn = this.modal.getByRole("button", { name: "Log in" })
        this.userid = page.locator("#nameofuser"); 
        this.row = page.locator("#tbodyid")
    }

    async addToCartProduct(productName,pass,username)
    {
        const pName = productName
        await this.login.click()

                
                await this.uname.fill(username)
                await this.password.fill(pass)
                await this.loginBtn.click()
        
                await expect(this.userid).toHaveText(`Welcome ${username}`, {
                        timeout: 30000
                     })

                
                const count = await this.row.locator(".col-lg-4.col-md-6.mb-4").count()
                  let i = 0
                  
                while(i<count)
                {
                 
                    let item = await this.row.locator(".col-lg-4.col-md-6.mb-4").nth(i).textContent()
                    if(await item.includes(productName))
                    {
                        
                        await this.row.locator(".col-lg-4.col-md-6.mb-4").nth(i).getByRole("link",{name:productName}).click()
                        break
                    }
                    i++
                }

                 const Ppage = await this.page.locator("#tbodyid")
                 const pro = await Ppage.locator(".name")
                 expect(pro).toContainText(productName)
                const dialogPromise = this.page.waitForEvent('dialog')
                await this.page.getByRole("link",{name:"Add to cart"}).click()
                const dialog = await dialogPromise
                expect(await dialog.message()).toBe("Product added.")
                await dialog.accept()
                await this.page.locator("#cartur").click()
                const tableRow = await this.page.locator(".table.table-bordered.table-hover.table-striped").locator(".success")
                await expect(tableRow).toContainText(productName)
                await tableRow.getByRole("link",{name:"Delete"}).click()
                
                
                
    }
}

module.exports = AddToCartAny