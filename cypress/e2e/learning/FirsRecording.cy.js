describe("FirsRecording", () => {
  it("tests FirsRecording", () => {
    cy.viewport(1365, 963);
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    cy.get("form > div:nth-of-type(1) input").type("Admin");
    cy.get("form > div:nth-of-type(2) input").type("admin123");
    cy.get("button").click();
    cy.location("href").should("eq", "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    cy.get("div:nth-of-type(3) div.orangehrm-dashboard-widget-body > div > div:nth-of-type(1) svg").click();
    cy.location("href").should("eq", "https://opensource-demo.orangehrmlive.com/web/index.php/leave/assignLeave");
    cy.get("div.oxd-topbar-header-userarea span").click();
    cy.get("header li:nth-of-type(4) > a").click();
    cy.location("href").should("eq", "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  });
});
