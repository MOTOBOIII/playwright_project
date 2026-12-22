const { expect } = require("@playwright/test")

class Moitors{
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

    async purchaseMonitor(username,pass,productName){
        await this.login.click()
        await this.uname.fill(username)
        await this.password.fill(pass)
        await this.loginBtn.click()

        await expect(this.userid).toHaveText(`Welcome ${username}`, {
                  timeout: 30000
                     })

        let i = 0
        let count = await this.page.locator(".list-group-item").count()
        while(i<count)
        {
            let item = await this.page.locator(".list-group-item").nth(i).textContent()
            if (item.includes("Monitors"))
            {
                await this.page.locator(".list-group-item").nth(i).click()
                break
            }
           
            i++
        }

         
            i = 0
             count = 0
             await expect(this.row.getByRole("link", { name: "Apple monitor 24" })).toBeVisible()

            count = await this.row.locator(".col-lg-4.col-md-6.mb-4").count()
               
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
                const dialogPromise = this.page.waitForEvent('dialog')
                await expect(this.page.getByRole("link",{name:"Add to cart"})).toBeVisible()
                await this.page.getByRole("link",{name:"Add to cart"}).click()
                const dialog = await dialogPromise
                expect(await dialog.message()).toBe("Product added.")
                await dialog.accept()

                await this.page.locator("#cartur").click()
                const tableRow = await this.page.locator(".table.table-bordered.table-hover.table-striped").locator(".success")
                await expect(tableRow).toContainText(productName)
                await this.page.getByRole("button",{name:"Place Order"}).click()

                const summary = await this.page.locator("#orderModal")
                await summary.getByText("Name:").fill("Akhil")
                await summary.getByText("Country:").fill("Akhil")
                await summary.getByText("City:").fill("Akhil")
                await summary.getByText("Credit card:").fill("Akhil")
                await summary.getByText("Month:").fill("Akhil")
                await summary.getByText("Year:").fill("Akhil")
                await summary.getByRole("button",{name:"Purchase"}).click()

                 const sucess = await this.page.locator(".sweet-alert.showSweetAlert.visible")
                await this.page.locator(".sa-confirm-button-container").getByRole("button",{name:"OK"}).click()
                await summary.getByRole("button",{name:"Close"}).nth(1).click()



        
    }
    
}
module.exports = Moitors