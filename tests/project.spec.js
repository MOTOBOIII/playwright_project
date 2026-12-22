const{test,except} = require('@playwright/test')
const Pomanager = require('..//pages/Pomanager')
const Cancel = require('..//pages/Cancel')
const testData = require('../utils/placeOrderDetails.json')

test('@signup Click on Signup and enter data and Sign-up into Demoblaze.com ',async({page})=>{
    
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo()
    await sign.sData(testData[0].username+Date.now(),testData[0].password)
})

test('@signupexit Click on Sign Up, enter the required details, and click Close',async({page})=>{
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo()
    const cancel = pomanager.getCancel()
    await cancel.sCancel(testData[0].username,testData[0].password)
})

test('@login Click on Login, enter valid login credentials, and log in to Demoblaze.com successfully ',async({page})=>{
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo()
    const validLogin = pomanager.getValidLogin()
    await validLogin.validLogin(testData[0].username,testData[0].password)
    await validLogin.logOut()
})

test('@logininvaliduser Click on Login, enter an invalid username and a valid password, and click the Login button',async({page})=>{
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo()
    const invalidUser = pomanager.getInvalid()
    await invalidUser.invalidUserLogin(testData[0].password)
})
test('@logininvalidpass Click on Login, enter a valid username and an invalid password, and click the Login button',async({page})=>{
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo()
    const invalidPass = pomanager.getInvalidPass()
    await invalidPass.invalidPassLogin(testData[0].username)
})
test('@logininvaliduserpass Click on Login, enter an invalid username and password, and click the Login button',async({page})=>{
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo()
    const invalidUserPassLogin = pomanager.getInvalidUserPass()
    await invalidUserPassLogin.invalidUserInvalidPass()
})

test('@addtocart Log in to Demoblaze.com and add a product to the shopping cart',async({page})=>{
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo() 
    const addAnyProduct = pomanager.getAddToCartAnyProducts()
    await addAnyProduct.addToCartProduct(testData[0].productname,testData[0].password,testData[0].username)
    const validLogin = pomanager.getValidLogin()
    await validLogin.logOut()
})

test('@phonepurchase Log in to Demoblaze.com, navigate to the Phones category, select a product,enter the data, and complete the purchase ',async({page})=>{
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo()
    const phone = pomanager.getPurchasePhone()
    await phone.purchasePhone(testData[0].username,testData[0].password,testData[1].productname)
    const validLogin = pomanager.getValidLogin()
    await validLogin.logOut()
})
test('@monitorpurchase Log in to Demoblaze.com, navigate to the Monitors category, select a product,enter the data, and complete the purchase',async({page})=>{
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo()
    const monitor = pomanager.getPurchaseMonitor()
    await monitor.purchaseMonitor(testData[0].username,testData[0].password,testData[1].monitorName)
    const validLogin = pomanager.getValidLogin()
    await validLogin.logOut()
})
test('@loginlogout Log in to Demoblaze.com using valid credentials and then log out successfully',async({page})=>{
    const pomanager = new Pomanager(page)
    const sign = pomanager.getSignUp()
    await sign.goTo()
    const loginLogOut = pomanager.getLoginLogOut()
    await loginLogOut.validLogin(testData[0].username,testData[0].password)

})

//