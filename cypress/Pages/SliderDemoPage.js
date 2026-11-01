export class SliderDemoPage {

    slider =cy.get('#slider3 input[type="range"]')

   
    setSliderValue(sliderValue) {
        this.slider
            // 1. Move cursor strictly to the center of the slider element first
            .trigger('mouseover', { position: 'center', force: true })
            // 2. Click down to anchor the cursor focus right on the element
            .trigger('mousedown', { button: 0, force: true })
            // 3. Update the DOM values
            .invoke('val', sliderValue)
            .trigger('change')
            .trigger('input')
            // 4. Safely lift the cursor without dragging it across the screen
            .trigger('mouseup', { force: true })
            .then(($slider) => {
                const currentVal = $slider.val();
                cy.task('log', `Changed slider value: ${currentVal}`);
                cy.log('Changed slider value: ' + currentVal);
                expect(currentVal).to.include('95');
            });
    }
    }
