/// <reference types="cypress"/>

describe('Validate Checkboxes & Radio Button', function()
{
    before(function(){
        cy.visit('https://formfacade.com/website/google-forms-question-types-dropdown.html')
    })
    
    /* it('Validate checkboxes', function(){
        cy.visit('https://formfacade.com/website/google-forms-question-types-checkboxes-multi-select.html')
        
        // check all checkboxes
        //cy.get('input[type="checkbox"]').check()
        //cy.xpath('//*[@id="entry.1587519277.On foot"]').check()
        
        // Uncheck all checkboxes
        //cy.get('input[type="checkbox"]').uncheck()
        //cy.xpath('//*[@id="entry.1587519277.On foot"]').uncheck()
        
        // Check one Specific Check box
        //cy.get('input[type="checkbox"]').check('On foot')
        
        // Check multiple checkboxes
        cy.get('input[type="checkbox"]').check(['On foot', 'Bicycle'])

    }) */

    it('Validate Radio Buttons', function(){
        
        //cy.get('input[type="radio"]').first().check()
        //cy.get('input[type="radio"]').check('Cycle')
        cy.get('input[type="radio"]').should('have.length', 6)

    })
})