/// <reference types="cypress"/>

describe('Validate login Functionnality', () =>
{
    it('Validate login with Valid Credentials', () => 
    {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        //cy.get('[name="username"]').type('Admin')
        //cy.get('[name="password"]').type('admin123')
        //cy.get('.oxd-button').click();
        cy.xpath('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[1]/div/div[2]/input').type('Admin')
        cy.xpath('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[2]/div/div[2]/input').type('admin123')
        cy.xpath('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[3]/button').click()
        cy.get(':nth-child(3) > .oxd-main-menu-item').click()
        //cy.get('.oxd-topbar-body-nav > ul').contains('apply', {matchCase: false}).click()
        //cy.get('.oxd-topbar-body-nav > ul').contains(/^M\w+/).click()
        //cy.contains('Apply').click()
        cy.get('.oxd-topbar-body-nav > ul').find('li a').contains('Apply').click()
        


    }

)
}

)