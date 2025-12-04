export class register{
    weblocators={
        btnSignUp : '#signin2',
        txtUserName : '#sign-username',
        txtPassword : '#sign-password',
        btnSubmit : '[onclick = "register()"]' 
    }

    openUrl(){
        cy.visit(Cypress.env('URL'))
    }

    clickSignUPbutton(){
        cy.get(this.weblocators.btnSignUp).click()
    }

    // enetrUserName(){
    //     cy.get(this.weblocators.txtUserName).type('salman')
    // }

    enterUserName(){
        cy.get(this.weblocators.txtUserName).type('nadimljkehrjfher')
    }

    enterPassword(){
        cy.get(this.weblocators.txtPassword).type('Salman@1')
    }

    clickOnSignUpSubmitBtn(){
        cy.get(this.weblocators.btnSubmit).click()
    }

}