/// <reference types="cypress"/>

describe('Handlig Iframes', function()
{
    it('Validate That User Should Be Able To Write A Text Inside The Available Area ', function(){
        cy.visit('https://www.tiny.cloud/docs/tinymce/latest/')
        cy.get('#default-editor_ifr').then(function($iframe){
            
            let iframeBody = $iframe.contents().find('body')

            cy.wrap(iframeBody)
               .clear()
               .type("Welcome to Cypress tutorial about Handling Iframes")
               .type('{selectall}')
               cy.get('[aria-label="Bold"]').click()
               

        })
    })
})