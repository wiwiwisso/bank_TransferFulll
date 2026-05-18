    class BankTransferPage {
    
        dateInputSelector = "#transferDate";
        amountInputSelector = "#amount";
        submitButtonSelector = "#submitTransfer";
        beneficiaryNamesSelector = "#beneficiary";
        ibanInputSelector = "#iban";
        transferModeSelector = "#transferMode";
        labelInputSelector = "#label";

        fillBeneficiaryName(name) {
            cy.get(this.beneficiaryNamesSelector).type(name);
        }

        fillIBAN(iban) {
            cy.get(this.ibanInputSelector).type(iban);
        }
        fillLabel(label) {
            cy.get(this.labelInputSelector).type(label);
        }

        fillAmount(amount) {
            cy.get(this.amountInputSelector).type(amount);
        }

        selectTransferMode(mode) {
            cy.get(this.transferModeSelector).select(mode);
        }

        fillTransferDate(date) {
            const formattedDate = date.toISOString().split("T")[0];
            cy.get(this.dateInputSelector).type(formattedDate);
        }

        submit() {
            cy.get(this.submitButtonSelector).click();
        }

        verifyTransferMessage(message) {
            cy.get("#transferMessage").should("contain", message);
        }
    }
    export default BankTransferPage;
   