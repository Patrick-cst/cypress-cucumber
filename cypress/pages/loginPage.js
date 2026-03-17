class LoginPage {

    elements = {

        usernameInput: () => cy.get('#user-name'),

        passwordInput: () => cy.get('#password'),

        loginButton: () => cy.get('#login-button'),

        homePageLogo: () => cy.get('.app_logo')
    }

    visitLoginPage(){
        cy.visit("https://www.saucedemo.com/")
    }

    typeUsername(username){
        this.elements.usernameInput().type(username)
    }

    typePassword(password){
        this.elements.passwordInput().type(password)
    }

    clickLogin(){
        this.elements.loginButton().click()
    }

    validateHomePage(){
        this.elements.homePageLogo().should('be.visible')
    }

}

module.exports = new LoginPage();