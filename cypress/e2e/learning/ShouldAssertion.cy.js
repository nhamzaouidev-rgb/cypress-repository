/// <reference types="cypress"/>

describe('BDD Style Should Implicit Assertions', function()
{
    it('Validate OrangeHRM Login Page', function(){
        cy.visit('https://opensource-demo.orangehrmlive.com/')
        cy.url().should('include', '/auth/login')
        cy.title().should('eq', 'OrangeHRM')
        cy.get('.oxd-text--h5').should('have.text', 'Login')
        cy.get('.oxd-sheet > :nth-child(2)').should('include.text', 'admin123')
        cy.get('.oxd-text--h5').should('not.contain', 'Logout')
        cy.get('[name="username"]').should('be.visible')
        cy.get('[name="username"]').should('exist')
        cy.get('[name="username"]').should('be.enabled').and('not.be.disabled')
        cy.get('.oxd-button').should('have.css', 'background-color', 'rgb(255, 123, 29)')
    })
})