class FaceDetection 
{
    
    constructor(video, width, height)
    {
        this.video = video;
        this.width = width;
        this.height = height;
        this.scaleFactor = 1.2;
        this.detector = new objectdetect.detector(width, height, this.scaleFactor, objectdetect.frontalface);
        this.faceImg = createImage(width, height);
        this.faces = [];
        this.currentFaceEffect = 'detect';
        this.filterProcessor = new FilterProcessor(this.faceImg);
        this.applyEmojiFace = false;
        this.emojiFace = loadImage("assets/e2.png");
        
        this.matrix = [
            [1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81],
            [1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81],
            [1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81],
            [1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81],
            [1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81],
            [1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81],
            [1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81],
            [1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81],
            [1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81, 1/81]
        ];
        this.matrixSize = this.matrix.length;
    }

    detectAndDrawFaces() 
    {
        this.faceImg.copy(this.video, 0, 0, this.video.width, this.video.height, 0, 0, this.width, this.height);
        this.faces = this.detector.detect(this.faceImg.canvas);

        strokeWeight(2);
        stroke(255);
        noFill();

        // Handle greyscale effect separately 
        if(this.currentFaceEffect == 'greyscale') 
        {
            let greyscaleImg = this.filterProcessor.applyGreyScaleFilter(this.video);
            image(greyscaleImg, 0, 0, this.width, this.height); 
        }

        for(let i = 0; i < this.faces.length; i++) 
        {
            let face = this.faces[i];
            if(face[4] > 4)
            {
                let faceRect = this.faceImg.get(face[0], face[1], face[2], face[3]);

                if(this.currentFaceEffect != 'detect' && this.currentFaceEffect != 'greyscale')
                {
                    let processedFace = this.applyFaceEffect(faceRect);
                    image(processedFace, face[0], face[1], face[2], face[3]);//Apply effect only to faceRect
                } 
                else if(this.currentFaceEffect == 'detect')
                {
                    rect(face[0], face[1], face[2], face[3]);//Draw detection box
                }
                if (this.applyEmojiFace) {
                    image(this.emojiFace, face[0], face[1], face[2], face[3]);//Draw emoji
                }
            }
        }
    }

    applyFaceEffect(faceRect)
    {
        if(this.currentFaceEffect == 'blur')
        {
            return this.applyBlurFilter(faceRect);
        } 
        else if(this.currentFaceEffect == 'color') 
        {
            return this.applyColorConversion(faceRect);
        } 
        else if(this.currentFaceEffect == 'pixelate')
        {
            return this.applyPixelation(faceRect);
        }
        return faceRect; //Default
    }

    applyColorConversion(img) 
    {
        img.loadPixels();
        
        for(let x = 0; x < img.width; x++) 
        {
         for(let y = 0; y < img.height; y++)
         {
            let index = (y * img.width + x) * 4;
             
            let r = img.pixels[index + 0];
            let g = img.pixels[index + 1];
            let b = img.pixels[index + 2];
            let a = img.pixels[index + 3];

            let yVal = 0.299 * r + 0.587 * g + 0.114 * b;
            let cbVal = -0.169 * r - 0.331 * g + 0.500 * b + 128;
            let crVal = 0.500 * r - 0.419 * g - 0.081 * b + 128;

            img.pixels[index + 0] = yVal;
            img.pixels[index + 1] = cbVal;
            img.pixels[index + 2] = crVal;
            img.pixels[index + 3] = a;
         }
        }
        img.updatePixels();
        return img;
    }
    
    applyPixelation(img) 
    {
        let blockSize = 5; 
        let outImage = createImage(img.width, img.height); 
        outImage.loadPixels();

        for(let y = 0; y < img.height; y += blockSize) 
        {
         for(let x = 0; x < img.width; x += blockSize) 
         {
            let totalIntensity = 0;
            let count = 0;

            for(let dy = 0; dy < blockSize; dy++)
            {
             for(let dx = 0; dx < blockSize; dx++)
             {
                let px = x + dx;
                let py = y + dy;

                if(px < img.width && py < img.height) 
                {
                    let pixColor = img.get(px, py); 
                    let intensity = pixColor[0]; 
                    totalIntensity += intensity;
                    count++;
                }
             }
            }

            let avgIntensity = totalIntensity / count;

            for(let dy = 0; dy < blockSize; dy++)
            {
             for(let dx = 0; dx < blockSize; dx++) 
             {
                let px = x + dx;
                let py = y + dy;

                //Ensure within boundary
                if (px < img.width && py < img.height)
                {
                    outImage.set(px, py, color(avgIntensity)); 
                }
             }
            }
         }
        }

        outImage.updatePixels(); 
        return outImage;
    }
    
    applyBlurFilter(img)
    {
        img.loadPixels();
        
        for(let x = 0; x < img.width; x++) 
        {
         for(let y = 0; y < img.height; y++) 
         {
            var index = (y * img.width + x) * 4;

            var c = this.convolution(x, y, this.matrixSize, img);

            img.pixels[index + 0] = c[0];
            img.pixels[index + 1] = c[1];
            img.pixels[index + 2] = c[2];
            img.pixels[index + 3] = 255;
         }
        }
        img.updatePixels();
        return img;
    }
    
    convolution(x, y, matrixSize, img)
    {
        var totalRed = 0;
        var totalGreen = 0;
        var totalBlue = 0;
        
        var offset = floor(matrixSize/2);

        for(var i = 0; i < matrixSize; i++) 
        {
         for(var j = 0; j < matrixSize; j++)
         {
            var xloc = x + i - offset;
            var yloc = y + j - offset;

            var index = (yloc * img.width + xloc) * 4;

            index = constrain(index, 0, img.pixels.length - 1);

            totalRed += img.pixels[index + 0] * this.matrix[i][j];
            totalGreen += img.pixels[index + 1] * this.matrix[i][j];
            totalBlue += img.pixels[index + 2] * this.matrix[i][j];
         }
        }
        
        return[totalRed, totalGreen, totalBlue];
    }
}

