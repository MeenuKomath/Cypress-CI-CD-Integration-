/// <reference types="cypress" />
import { FormDemoPage } from '../Pages/FormDemoPage.js';
import { SliderDemoPage } from '../Pages/SliderDemoPage.js';
import { BasePage } from '../Pages/BasePage.js';


describe('Cypress CI/CD Integration', () => {


    let testData;

    before(() => {

        // Load the JSON file from the cypress/fixtures folder
        cy.fixture('test-data.json').then((data) => {
            testData = data;
        })
    })
    beforeEach(() => {
        cy.visit('/')
        cy.task('log', '--- Successfully visited the homepage ---');
      
    })
    it('Test Scenario 1: Slider Test', () => {

        const basePage = new BasePage()
        let sliderValue = '95'
        basePage.clickdragAndDropSliders()
        const sliderDemoPage = new SliderDemoPage()
        sliderDemoPage.setSliderValue(sliderValue)
    })
    it('Test Scenario 2:Input Demo Form Test ', () => {

     
        const basePage = new BasePage()
        basePage.clickInputFormSubmit()
        const formDemoPage = new FormDemoPage()
        formDemoPage.enterName(testData.name)
        formDemoPage.enterEmail(testData.email)
        formDemoPage.enterPassword(testData.password)
        formDemoPage.enterCompany(testData.company)
        formDemoPage.enterWebsite(testData.website)
        formDemoPage.selectCountry(testData.country)
        formDemoPage.enterCity(testData.city)
        formDemoPage.enterAddress1(testData.address1)
        formDemoPage.enterAddress2(testData.address2)
        formDemoPage.enterState(testData.state)
        formDemoPage.enterZipCode(testData.zip)
        formDemoPage.submitForm()
        formDemoPage.getSuccessMessage()
        
    })

})




