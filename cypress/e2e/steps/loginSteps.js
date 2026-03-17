import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const loginPage = require("../../pages/loginPage");

Given("que acesso a página de login", () => {

    loginPage.visitLoginPage()

})

When("informo usuario {string}", (username) => {

    loginPage.typeUsername(username)

})

When("informo senha {string}", (password) => {

    loginPage.typePassword(password)

})

When("clico no botão login", () => {

    loginPage.clickLogin()

})

Then("devo visualizar a página inicial", () => {

    loginPage.validateHomePage()

})