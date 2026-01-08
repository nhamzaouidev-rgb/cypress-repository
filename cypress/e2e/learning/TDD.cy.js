/// <reference types="cypress"/>

describe('BDD Style Assertions', function()
{
    it('Validate Complex Data Using Assert', function(){
    
        cy.visit('www.google.com')

        // Asserting Strings
        let firstName = 'TestingNoor'

        assert.equal(firstName, 'TestingNoor')
        assert.include(firstName, 'Testing')
        assert.typeOf(firstName, 'String')
        assert.notTypeOf(firstName, 'Integer')

        // Asserting Objects
        let person = {
            first: "Testing", last: "Noor"
        };

        assert.property(person, 'last')
        assert.isObject(person)
        assert.deepPropertyVal(person, 'last', 'Noor')
        assert.deepEqual(person, {
            first: "Testing", last: "Noor"
        })

        // Asserting Arrays
        let employeeIds = [1,2,3,4,5]

        assert.isArray(employeeIds)
        assert.includeDeepMembers(employeeIds, [2,3])
        assert.includeDeepOrderedMembers(employeeIds, [1,2,3,4,5])
        assert.typeOf(employeeIds, 'Array')

    


    })
})