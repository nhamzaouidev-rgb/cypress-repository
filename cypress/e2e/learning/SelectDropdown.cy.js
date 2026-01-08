/// <reference types="cypress"/>

describe('Validate Dropdowns', function()
{

    /* it('Validate select based dropdown', function(){
        cy.visit('https://www.google.com/')

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
        cy.get('.product_sort_container').select('Price (high to low)')
    }) */

    it('Validate Auto Complete Based Dropdown', function(){
        cy.visit('https://www.google.com/')

        cy.get('#APjFqb').type('cypress automation')
        cy.contains('cypress automation tutorial').click()
    })

})