/// <reference types="cypress"/>

describe('Smoke Test', () =>
{

    before(function(){
        cy.visit('https://www.saucedemo.com/')
    })

    beforeEach(function(){
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
    })

    it('Validate Link', () => 
    {
        cy.get('#item_4_title_link > div').click()

    }
)

    //it('Validate Add To Cart', () => 
    //{
      //  cy.get('#add-to-cart-sauce-labs-backpack').click()

    //}
//)

    afterEach(function(){
        cy.get('#react-burger-menu-btn').click()
        cy.get('#logout_sidebar_link').click()
    })

}

)