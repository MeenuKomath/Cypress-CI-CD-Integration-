export class FormDemoPage {

	name_textbox = cy.get('#name')
	email_textbox = cy.get('#inputEmail4')
	password_textbox = cy.get('#inputPassword4')
	company_textbox = cy.get('#company')
	website_textbox = cy.get('#websitename')
	city_textbox = cy.get('#inputCity')
	country_textbox = cy.get("select[name='country']")
	address1_textbox = cy.get('#inputAddress1')
	address2_textbox = cy.get('#inputAddress2')
	state_textbox = cy.get('#inputState')
	zip_textbox = cy.get('#inputZip')
	submitBtn = cy.xpath("//button[text()='Submit']")
	succesMsg = cy.xpath("//p[@class='success-msg hidden']")

	enterName(name) {

		this.name_textbox.type(name)
	}
	enterEmail(email) {

		this.email_textbox.type(email)
	}
	enterPassword(password) {

		this.password_textbox.type(password)

	}
	enterCompany(company) {

		this.company_textbox.type(company)

	}
	enterWebsite(website) {

		this.website_textbox.type(website)

	}
	enterCity(city) {

		this.city_textbox.type(city)

	}
	selectCountry(country) {

		this.country_textbox.select(country)

	}
	enterAddress1(address1) {

		this.address1_textbox.type(address1)

	}

	enterAddress2(address2) {

		this.address2_textbox.type(address2)

	}

	enterState(state) {

		this.state_textbox.type(state)

	}
	enterZipCode(zip) {

		this.zip_textbox.type(zip)

	}
	submitForm() {

		this.submitBtn.click({ force: true })

	}


	getSuccessMessage() {
		this.succesMsg
			.invoke('text')
			.then((text) => {
				const succesMsg = text.trim();
				cy.log('The extracted Success Message: ' + succesMsg);
				cy.task('log', `The extracted Success Message : ${succesMsg}`);
				expect(succesMsg).to.eq('Thanks for contacting us, we will get back to you shortly.');
			});
	}
	
	
}
