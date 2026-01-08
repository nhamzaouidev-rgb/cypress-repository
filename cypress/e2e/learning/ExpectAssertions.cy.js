/// <reference types="cypress"/>

describe('BDD Style Expect Explicit Assertions', function()
{
    it('Validate Complex Data Using Expect', function(){
        cy.visit('www.google.com')

        // Simple String Verification
        let PageName = "Google HomePage"
        expect(PageName).to.not.equal('Google')
        expect(PageName).to.be.equal('Google HomePage')
        expect(PageName).to.be.a('string')
        expect(PageName).to.have.length.of.at.most(15)

        // Validating Objects
        let person = {
            firstName: "Testing", lastName: "Funda"
        };
        expect(person).to.deep.equal({
            firstName: "Testing", lastName: "Funda"
        })
        expect(person).to.have.property('lastName', 'Funda')

        // Validating Arrays
        let employeeIds = [1, 2, 3, 4, 5]
        expect(employeeIds).to.have.ordered.members([1,2,3,4,5])
        expect(employeeIds).to.include(2)
        expect(employeeIds).to.include.members([5,4])

    })
})