import { register } from '../../pages/signup'
const registerObj = new register();

describe('sign up', () =>{

    it('sign flow automation', () =>{
        registerObj.openUrl();
        registerObj.clickSignUPbutton();
        registerObj.enterUserName();
        registerObj.enterPassword();
        registerObj.clickOnSignUpSubmitBtn()
    })
})