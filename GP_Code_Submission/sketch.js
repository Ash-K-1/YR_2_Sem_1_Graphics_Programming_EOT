/***** Commentary *****/
/*In this project, the goal was to explore and implement image processing techniques, particularly focusing on thresholding using different color channels like RGB, YCbCr, and HSV. Through this, my aim was to isolate and enhance certain features of an image by controlling specific color ranges. This technique can be useful in many domains such as object detection and etc.

While testing image thresholding across the different color channels (RGB, YCbCr, HSV), I observed that each channel provided varying levels of detail and segmentation. The RGB channel segmentation was straightforward but didn't perform well on nuanced images where lighting and shading varied. HSV proved to be more flexible, especially for identifying specific hues like green or yellow, but required precise tuning to isolate the desired range. YCbCr worked well for specific use cases but struggled with general-purpose segmentation.

Thresholding in the HSV channel delivered the best results for identifying objects or regions based on color hue. By adjusting the tolerance for the hue, saturation, and value, I was able to separate and highlight regions of interest, such as isolating yellow tones in buildings or green tones in plant life.

One of the key challenges faced during this project was ensuring accuracy in hue segmentation, particularly in the HSV space. Since hue values are cyclical (0 to 360), ensuring that ranges like 350 to 10 were correctly identified required careful handling. The implementation of the isHueInRange() function solved this problem, allowing us to detect hue ranges that wrap around 0. Additionally, balancing the thresholds for saturation and value proved tricky, as low saturation or value could cause loss of detail.

I successfully implemented and tested various color-based thresholding techniques, achieving the project primary goals. However, if I had more time, I would explore advanced image segmentation algorithms and work on displaying emoji with detected face.

Additionally, I found that working directly with the HSV color space was more intuitive for isolating color-specific regions than RGB, but the sensitivity of hue and the cyclic nature posed some challenges that required algorithmic solutions.

As a unique extension, I implemented cartoon-style emoji overlay feature triggered by key presses. This extension makes the project more interactive and demonstrates a fun, practical application of image processing that goes beyond simple thresholding, making it suitable for applications in augmented reality and creative media. Additionally, a series of buttons and a dropdown menu were implemented to switch between different color channels and apply effects like greyscale, blur, and pixelation. The user interface was designed to be aesthetically pleasing, using vibrant colors and clean, modern styles to enhance the overall user experience. These interactive elements make the project easy to navigate and customize, improving both functionality and presentation.

In conclusion, this project gave us valuable insights into image processing, especially in how different color spaces and thresholds can impact segmentation quality. The integration of real-time face detection adds an engaging layer of functionality that broadens the scope of potential applications.*/
/***** Commentary End *****/

let webcam;
let capture;
let captureButton;
let importImageButton;
let invertButton;
let importedImage;

let thresholdSliderR, thresholdSliderG, thresholdSliderB;
let thresholdSliderY, thresholdSliderCB, thresholdCR;
let thresholdSliderH, thresholdSliderS, thresholdSliderV;

let redValue, greenValue, blueValue;
let hueValue, saturationValue, valueValue;
let yValue, cbValue, crValue;

let getWidth = 480;
let getHeight = 600;
let snapshotTaken = false;
let imageLoaded = false;
let invertImage = false;

let faceDetection; 
let currentFaceEffect = 'detect'; //Default face detection

function setup() 
{
    let canvas = createCanvas(getWidth, getHeight);
    canvas.style('border', '2px solid #40E0D0');
    pixelDensity(1);
    colorMode(RGB);
    
    webcam = createCapture(VIDEO);
    webcam.size(getWidth/3, getHeight/5);
    webcam.hide();
    
    let belowDiv = createDiv('');
    belowDiv.position(0, getHeight);
    belowDiv.size(getWidth, 100);
    belowDiv.style('background-color', '#DC143C');
    belowDiv.style('border', '2px solid #40E0D0'); 
    
    let besideDiv = createDiv('');
    besideDiv.position(getWidth, 0);
    besideDiv.size(180, getHeight + 70);
    besideDiv.style('background-color', '#DC143C')
    besideDiv.style('border', '2px solid #40E0D0');
    besideDiv.style('padding', '30px 0px 0px 10px');
    
    let newButton = new Button();
    faceDetection = new FaceDetection(webcam, getWidth / 3, getHeight / 5); 
    
    ///// ***** BELOW DIV START ***** /////
        
    thresholdSliderR = new CustomSlider(3, getHeight + 40, 0, 255, 100, 'Red:');
    thresholdSliderG = new CustomSlider(getWidth / 3 + 3, getHeight + 40, 0, 255, 100, 'Green:');
    thresholdSliderB = new CustomSlider(getWidth / 1.5 + 3, getHeight + 40, 0, 255, 100, 'Blue:');
    
    thresholdSliderY = new CustomSlider(3, getHeight + 40, 0, 255, 100, 'Y:');
    thresholdSliderCB = new CustomSlider(getWidth / 3 + 3, getHeight + 40, 0, 255, 100, 'Cb:');
    thresholdSliderCR = new CustomSlider(getWidth / 1.5 + 3, getHeight + 40, 0, 255, 100, 'Cr:');
    
    thresholdSliderH = new CustomSlider(3, getHeight + 40, 0, 360, 180, 'Hue:');
    thresholdSliderS = new CustomSlider(getWidth / 3 + 3, getHeight + 40, 0, 100, 50, 'Saturation:');
    thresholdSliderV = new CustomSlider(getWidth / 1.5 + 3, getHeight + 40, 0, 100, 50, 'Value:');
    
    hideAllSliders();
    
    //RGB sliders set as default
    thresholdSliderR.show();
    thresholdSliderG.show();
    thresholdSliderB.show();
    
    ///// ***** BELOW DIV END ***** /////
    
    ///// ***** BESIDE DIV START ***** /////
    
    newButton.createButton('Capture Snapshot', besideDiv, captureSnapshot, '10px 20px');
    
    //Create a file input element
    let fileInput = createFileInput(handleFile);
    fileInput.attribute('id', 'file-hidden');
    fileInput.style('display', 'none');
    fileInput.parent(besideDiv);
    
    newButton.createButton('Choose File', besideDiv, () => {document.getElementById('file-hidden').click()}, '10px 42px'); //Usage of arrow functions which triggers a click function
    newButton.createButton('Help', besideDiv, () => {alert("Instructions:\n1. Capture or import an image.\n2. Adjust the sliders to apply effects.\n3. Use the dropdown to select a channel.\n4. Press 1-5 to apply different effects.")}, '10px 68px');
    newButton.createButton('Save Image', besideDiv, () => {saveCanvas(canvas, 'Image', 'png')}, '10px 42px');
    newButton.createButton('Reset', besideDiv, () => {resetState(); document.getElementById('file-hidden').value = ''; dropdown.value('RGB Channel'); setup();}, '10px 64px');
    newButton.createButton('Invert Image', besideDiv, () => {invertImage = !invertImage;}, '10px 40px');
    
    // Create the dropdown menu
    let dropdown = createSelect().parent(besideDiv);
    dropdown.option('RGB Channel');
    dropdown.option('YCbCr Channel');
    dropdown.option('HSV Channel');
    dropdown.style('margin-bottom', '130px');
    dropdown.style('margin-left', '25px');
    dropdown.changed(updateBottomDiv);
    
    ///// ***** BESIDE DIV END ***** /////
}

function draw()
{
    background(0);
    
    if(importedImage)
    {
        processAndDisplayImage(importedImage);
    }
    else if(!snapshotTaken) 
    {
        invertImage = false;
        push();
        translate(getWidth / 3, 0);
        scale(-1, 1, 1);
        image(webcam, 0, 0, getWidth / 3, getHeight / 5);
        pop();
    } 
    else
    {
        processAndDisplayImage(capture);
        webcam.stop();
        webcam.hide();
    }
}

function processAndDisplayImage(img)
{   
    push();
    let filterProcessor = new FilterProcessor(img);
    let width = getWidth / 3;
    let height = getHeight / 5;
    let invertWidth = 0;
    if(invertImage) 
    {
        invertWidth = - (getWidth / 3);
        translate(width, 0); 
        scale(-1, 1); //Apply horizontal inversion
        //console.log('Inverted'); //To check if inversion works
    }
    else invertWidth = getWidth / 3;
    
    img.loadPixels();
    image(img, 0, 0, width, height);

    // GrayScale Image
    let grayImage = filterProcessor.applyGreyScaleFilter();
    image(grayImage, invertWidth, 0, width, height);

    // RGB Split Channel
    let redChannel = filterProcessor.getColorChannel('r', false);
    let greenChannel = filterProcessor.getColorChannel('g', false);
    let blueChannel = filterProcessor.getColorChannel('b', false);

    image(redChannel, 0, height, width, height);
    image(greenChannel, invertWidth, height, width, height);
    image(blueChannel, invertWidth * 2, height, width, height);

    let thresholdR = filterProcessor.getColorChannel('r', true, thresholdSliderR.getValue());
    let thresholdG = filterProcessor.getColorChannel('g', true, thresholdSliderG.getValue());
    let thresholdB = filterProcessor.getColorChannel('b', true, thresholdSliderB.getValue());

    image(thresholdR, 0, height * 2, width, height);
    image(thresholdG, invertWidth, height * 2, width, height);
    image(thresholdB, invertWidth * 2, height * 2, width, height);

    // Color Conversion
    let colorConv1 = filterProcessor.convertToYCbCr();
    let colorConv2 = filterProcessor.convertToHSV();

    image(img, 0, height * 3, width, height);
    image(colorConv1, invertWidth, height * 3, width, height);
    image(colorConv2, invertWidth * 2, height * 3, width, height);

    let thresholdYCBCR = filterProcessor.thresholdYCbCr(thresholdSliderY.getValue(), thresholdSliderCB.getValue(), thresholdSliderCR.getValue());
    image(thresholdYCBCR, invertWidth, height * 4, width, height);
    
    let s = map(thresholdSliderS.getValue(), 0, 100, 0, 255);
    let v = map(thresholdSliderV.getValue(), 0, 100, 0, 255);
    let thresholdHSV = filterProcessor.thresholdHSV(thresholdSliderH.getValue(), thresholdSliderS.getValue(), thresholdSliderV.getValue());
    image(thresholdHSV, invertWidth * 2, height * 4, width, height);
    
    //Face Detection 
    translate(0, height * 4);
    
    image(img, 0, 0, getWidth / 3, getHeight / 5); 

    if(faceDetection) 
    {
    faceDetection.detectAndDrawFaces(); 
    }
    
    pop();
}

function captureSnapshot() 
{
    resetState();
    capture = webcam.get();
    faceDetection = new FaceDetection(capture, capture.width, capture.height); 
    snapshotTaken = true;
}

function handleFile(file) 
{
    if(file.type == 'image') 
    {
        loadImage(file.data, (img) => {
            
            let targetWidth = getWidth / 3;  
            let targetHeight = getHeight / 5;

            //Resize image
            img.resize(targetWidth, targetHeight);

            importedImage = img;
            faceDetection = new FaceDetection(importedImage, importedImage.width, importedImage.height);
        });
    } 
    else 
    {
        console.error("Selected file is not an image.");
    }
}

function resetState() 
{
    //Clear all state variables
    importedImage = null;
    capture = null;
    snapshotTaken = false;
    imageLoaded = false;
}

function hideAllSliders()
{
    thresholdSliderR.hide();
    thresholdSliderG.hide();
    thresholdSliderB.hide();
    thresholdSliderY.hide();
    thresholdSliderCB.hide();
    thresholdSliderCR.hide();
    thresholdSliderH.hide();
    thresholdSliderS.hide();
    thresholdSliderV.hide();
}

function updateBottomDiv()
{
    hideAllSliders();  

    let selected = this.value(); 

    if(selected == 'RGB Channel')
    {
        thresholdSliderR.show();
        thresholdSliderG.show();
        thresholdSliderB.show();
    } 
    else if(selected == 'YCbCr Channel') 
    {
        thresholdSliderY.show();
        thresholdSliderCB.show();
        thresholdSliderCR.show();
    }
    else if(selected == 'HSV Channel') 
    {
        thresholdSliderH.show();
        thresholdSliderS.show();
        thresholdSliderV.show();
    }
}

function keyPressed() 
{
    if (key == '5') 
    {
        currentFaceEffect = 'detect'; 
    } 
    else if (key == '1') 
    {
        currentFaceEffect = 'greyscale';
    } 
    else if (key == '2') 
    {
        currentFaceEffect = 'blur';
    } 
    else if (key == '3') 
    {
        currentFaceEffect = 'color';
    } 
    else if (key == '4') 
    {
        currentFaceEffect = 'pixelate';
    }
    else if (key == '6')
    {
        faceDetection.applyEmojiFace = !faceDetection.applyEmojiFace;
    }
    faceDetection.currentFaceEffect = currentFaceEffect; 
}





