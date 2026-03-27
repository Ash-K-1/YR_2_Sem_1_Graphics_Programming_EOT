class CustomSlider
{
    constructor(x, y, min, max, initialVal, labelText, width = '150px')
    {
        this.slider = createSlider(min, max, initialVal);
        this.slider.position(x, y);
        this.slider.style('width', width);
        this.labelText = labelText;
        this.label = createP(labelText + ' ' + initialVal);
        this.label.position(x + 5, y - 40);
        this.updateLabel();
    }
    
    getValue()
    {
        return this.slider.value();
    }
    
    setValue(val)
    {
        this.slider.value(val);
    }
    
    updateLabel()
    {
        this.slider.input(() => {
            let currentValue = this.getValue();
            this.label.html(this.labelText + ' ' + currentValue);
        });  
    }
    
    show()
    {
        this.label.show();
        this.slider.show();
    }
    
    hide()
    {
        this.label.hide();
        this.slider.hide();
    }
    
}