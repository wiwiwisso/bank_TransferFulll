class BankLoginPage {  

    static username = "#username";
    static password = "#password";
    static submitButton = "#submit";

    // Visit the login page
    static visit(url) {
        cy.visit(url);
    }

    // Fill in the username 
    static fillUsername(username) {
        cy.get(this.username).type(username);
    }

    // Fill in the password
    static fillPassword(password) {
        cy.get(this.password).type(password);
    }

    // Click the login button
    static submit() {
        cy.get(this.submitButton).click();
    }

    // Login As Authorised Transfer User
    static loginAsAuthorisedTransferUser(user) {
        this.fillUsername(user.username);
        this.fillPassword(user.password);
        this.submit();
    }

   // Login As Anauthorised Transfer User
    static loginAsAnauthorisedTransferUser(user) {
        this.fillUsername(user.username);
        this.fillPassword(user.password);
        this.submit();
    }

}

export default BankLoginPage;