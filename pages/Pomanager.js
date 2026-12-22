const Signup = require("../pages/Signup")
const Cancel = require("../pages/Cancel")
const LoginValid = require("..//pages/LoginValid")
const LoginInValidUser = require("./LoginInvalidUser")
const LoginInValidPass = require("./LoginInvalidPass")
const LoginInValidUserPass = require("./LoginInvalidUserPass")
const AddToCartAny = require("./AddToCartAny")
const Phone = require("./Phone")
const Monitor = require('./Monitors')
const LoginLogout = require('./LoginLogout')
class Pomanager{
    constructor(page){
        this.page = page
        this.signup = new Signup(page)
        this.cancel = new Cancel(page)
        this.loginValid = new LoginValid(page)
        this.invalidUser = new LoginInValidUser(page)
        this.invalidPass = new LoginInValidPass(page)
        this.invalidUserPass = new LoginInValidUserPass(page)
        this.addAnyProduct = new AddToCartAny(page)
        this.purchasePhone = new Phone(page)
        this.purchaseMonitor = new Monitor(page)
        this.loginLogout = new LoginLogout(page)
    }
    getSignUp(){
        return this.signup
    }
   getCancel()
    {
        return this.cancel
    }
    getValidLogin()
    {
        return this.loginValid
    }
    getInvalid()
    {
         return this.invalidUser
    }
    getInvalidPass()
    {
        return this.invalidPass
    }
    getInvalidUserPass()
    {
        return this.invalidUserPass
    }

    getAddToCartAnyProducts()
    {
        return this.addAnyProduct
    }
   getPurchasePhone()
   {
    return this.purchasePhone
   }
   getPurchaseMonitor()
   {
    return this.purchaseMonitor
   }
   getLoginLogOut()
   {
    return this.loginLogout
   }
    
}
module.exports = Pomanager