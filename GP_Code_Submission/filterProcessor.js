class FilterProcessor 
{
    constructor(img) 
    {
        this.img = img;
        this.imgFaceDetect = img;
    }

    resetProcessedImage()
    {
        this.processedImg = createImage(this.img.width, this.img.height);
        this.processedImg.loadPixels();
    }

    applyGreyScaleFilter() 
    {
        
        this.resetProcessedImage();
        this.img.loadPixels();
        
        for(var x = 0; x < this.img.width; x++)
        {
         for(var y = 0; y < this.img.height; y++)
         {
            var index = (y * this.img.width + x) * 4;

            var r = this.img.pixels[index + 0];
            var g = this.img.pixels[index + 1];
            var b = this.img.pixels[index + 2];
            var a = this.img.pixels[index + 3];

            var gray = r * 0.299 + g * 0.587 + b * 0.114;

            gray *= 1.2;
            gray = min(255, gray);

            this.processedImg.pixels[index + 0] = gray;
            this.processedImg.pixels[index + 1] = gray;
            this.processedImg.pixels[index + 2] = gray;
            this.processedImg.pixels[index + 3] = a;
         }
        }
        this.processedImg.updatePixels();
        return this.processedImg;
    }

    getColorChannel(channel, applyThreshold = false, threshold = 100)
    {
        this.resetProcessedImage();
        this.img.loadPixels();
        
        for(var x = 0; x < this.img.width; x++)
        {
         for(var y = 0; y < this.img.height; y++)
         {
            var index = (y * this.img.width + x) * 4;
             
            var r = this.img.pixels[index + 0];
            var g = this.img.pixels[index + 1];
            var b = this.img.pixels[index + 2];
            var a = this.img.pixels[index + 3];
             
            if(channel == 'r')
            {
                this.processedImg.pixels[index + 0] = applyThreshold ? (r > threshold ? 255 : 0) : r;
                this.processedImg.pixels[index + 1] = 0;
                this.processedImg.pixels[index + 2] = 0;
            } 
            else if(channel == 'g') 
            {
                this.processedImg.pixels[index + 0] = 0;
                this.processedImg.pixels[index + 1] = applyThreshold ? (g > threshold ? 255 : 0) : g;
                this.processedImg.pixels[index + 2] = 0;
            } 
            else if(channel == 'b')
            {
                this.processedImg.pixels[index + 0] = 0;
                this.processedImg.pixels[index + 1] = 0;
                this.processedImg.pixels[index + 2] = applyThreshold ? (b > threshold ? 255 : 0) : b;
            }
            this.processedImg.pixels[index + 3] = a;
         }
        }
        this.processedImg.updatePixels();
        return this.processedImg;
    }

    convertToYCbCr() 
    {
        this.resetProcessedImage();
        this.img.loadPixels();
        
        for (var x = 0; x < this.img.width; x++) 
        {
         for (var y = 0; y < this.img.height; y++)
         {
            var index = (y * this.img.width + x) * 4;
             
            var r = this.img.pixels[index + 0];
            var g = this.img.pixels[index + 1];
            var b = this.img.pixels[index + 2];
            var a = this.img.pixels[index + 3];
             
            var yVal = 0.299 * r + 0.587 * g + 0.114 * b;
            var cbVal = -0.169 * r - 0.331 * g + 0.500 * b + 128;
            var crVal = 0.500 * r - 0.419 * g - 0.081 * b + 128;
             
            this.processedImg.pixels[index + 0] = yVal;
            this.processedImg.pixels[index + 1] = cbVal;
            this.processedImg.pixels[index + 2] = crVal;
            this.processedImg.pixels[index + 3] = a;
         }
        }
        this.processedImg.updatePixels();
        return this.processedImg;
    }

    thresholdYCbCr(yThreshold = 100, cbThreshold = 100, crThreshold = 100)
    {
        this.resetProcessedImage();
        this.img.loadPixels();
        
        for (var x = 0; x < this.img.width; x++)
        {
         for (var y = 0; y < this.img.height; y++) 
         {
            var index = (y * this.img.width + x) * 4;
             
            var yVal = this.img.pixels[index + 0];
            var cbVal = this.img.pixels[index + 1];
            var crVal = this.img.pixels[index + 2];
            var a = this.img.pixels[index + 3];
             
            var yThresh = yVal > yThreshold ? 255 : 0;
            var cbThresh = cbVal > cbThreshold ? 255 : 0;
            var crThresh = crVal > crThreshold ? 255 : 0;
             
            var finalVal = yThresh & cbThresh & crThresh;
             
            this.processedImg.pixels[index + 0] = finalVal;
            this.processedImg.pixels[index + 1] = finalVal;
            this.processedImg.pixels[index + 2] = finalVal;
            this.processedImg.pixels[index + 3] = a;
         }
        }
        this.processedImg.updatePixels();
        return this.processedImg;
    }

    convertToHSV()
    {
        this.resetProcessedImage();
        this.img.loadPixels();
        
        for (var x = 0; x < this.img.width; x++)
        {
         for (var y = 0; y < this.img.height; y++)
         {
            var index = (y * this.img.width + x) * 4;
             
            var r = this.img.pixels[index + 0] / 255;
            var g = this.img.pixels[index + 1] / 255;
            var b = this.img.pixels[index + 2] / 255;
            var a = this.img.pixels[index + 3];
             
            var max = Math.max(r, g, b);
            var min = Math.min(r, g, b);
            var delta = max - min;
            var v = max;
            var s = max == 0 ? 0 : delta / max;
            var h = 0;
            if(delta != 0)
            {
                if(r == max) h = (g - b) / delta;
                else if(g == max) h = 2 + (b - r) / delta;
                else h = 4 + (r - g) / delta;
                
                h = h < 0 ? h + 6 : h;
                h *= 60;
            }
            this.processedImg.pixels[index + 0] = map(h, 0, 360, 0, 255);
            this.processedImg.pixels[index + 1] = s * 255;
            this.processedImg.pixels[index + 2] = v * 255;
            this.processedImg.pixels[index + 3] = a;
         }
        }
        this.processedImg.updatePixels();
        return this.processedImg;
    }   
    
    thresholdHSV(targetH, targetS, targetV, tolerance = 20) {
        this.resetProcessedImage();
        this.img.loadPixels();
        let d = pixelDensity();

        for (let x = 0; x < this.img.width; x++) {
            for (let y = 0; y < this.img.height; y++) {
                let index = (x + y * this.img.width) * 4 * d;
                let r = this.img.pixels[index];
                let g = this.img.pixels[index + 1];
                let b = this.img.pixels[index + 2];
                let a = this.img.pixels[index + 3];

                // Convert the RGB to HSV directly in this loop
                let max = Math.max(r, g, b) / 255;
                let min = Math.min(r, g, b) / 255;
                let delta = max - min;
                let v = max * 100;
                let s = max == 0 ? 0 : delta / max * 100;
                let h = 0;
                if(delta != 0) 
                {
                    if (r == max * 255) h = (g - b) / (delta * 255);
                    else if (g == max * 255) h = 2 + (b - r) / (delta * 255);
                    else h = 4 + (r - g) / (delta * 255);
                    h *= 60;
                    if (h < 0) h += 360;
                }

                //Check if hue saturation and value are within the target ranges
                if(this.isHueInRange(h, targetH, tolerance) && s >= targetS && v >= targetV) 
                {
                    //Set matching pixels to white
                    this.processedImg.pixels[index] = 255;
                    this.processedImg.pixels[index + 1] = 255;
                    this.processedImg.pixels[index + 2] = 255;
                    this.processedImg.pixels[index + 3] = 255;
                } 
                else 
                {
                    //Set non-matching pixels to black
                    this.processedImg.pixels[index] = 0;
                    this.processedImg.pixels[index + 1] = 0;
                    this.processedImg.pixels[index + 2] = 0;
                    this.processedImg.pixels[index + 3] = 255;
                }
            }
        }

        this.processedImg.updatePixels();
        return this.processedImg;
    }

    isHueInRange(pixelHue, targetHue, tolerance) 
    {
        let lowerBound = (targetHue - tolerance + 360) % 360;
        let upperBound = (targetHue + tolerance) % 360;

        if(lowerBound < upperBound)
        {
            return pixelHue >= lowerBound && pixelHue <= upperBound;
        } 
        else 
        {
            return pixelHue >= lowerBound || pixelHue <= upperBound;
        }
    }
    
}

