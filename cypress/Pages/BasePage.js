 export class BasePage {

	 inputFormsubliLink = cy.xpath("//a[text()='Input Form Submit']")
	 dragAndDropSlider = cy.xpath("//a[text()='Drag & Drop Sliders']")

	  
	
	 clickInputFormSubmit() {

		 this.inputFormsubliLink.click()
	}

	 clickdragAndDropSliders() {

		 this.dragAndDropSlider.click({ force: true })
	}

}