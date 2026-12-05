class FooterClass {
  get footerCopyRightText() {
    return cy.get('[class="footer_copy"]');
  }
  get robotImage() {
    return cy.get('[class="footer_robot"]');
  }
  /** saucedemo renamed the Twitter icon to X, so the class is now social_x. */
  get xImage() {
    return cy.get(".social_x");
  }
  get facebookImage() {
    return cy.get(".social_facebook");
  }
  get linkedinImage() {
    return cy.get(".social_linkedin");
  }

  verifyFooterSocialSitesImagesAreVisible() {
    this.xImage.should("be.visible");
    this.facebookImage.should("be.visible");
    this.linkedinImage.should("be.visible");
  }
  verifyFooterCopyRightTextIsVisible() {
    this.footerCopyRightText.should("be.visible");
  }
 
}
export default new FooterClass();
