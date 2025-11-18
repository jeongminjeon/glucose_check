// Main Application Logic

// DOM Elements
const elements = {
    cameraSection: document.getElementById('camera-section'),
    cameraPreview: document.getElementById('camera-preview'),
    imagePreview: document.getElementById('image-preview'),
    video: document.getElementById('video'),
    canvas: document.getElementById('canvas'),
    capturedImage: document.getElementById('captured-image'),
    startCameraBtn: document.getElementById('start-camera-btn'),
    captureBtn: document.getElementById('capture-btn'),
    stopCameraBtn: document.getElementById('stop-camera-btn'),
    uploadBtn: document.getElementById('upload-btn'),
    fileInput: document.getElementById('file-input'),
    analyzeBtn: document.getElementById('analyze-btn'),
    analyzeBtnContainer: document.getElementById('analyze-btn-container'),
    loadingSection: document.getElementById('loading-section'),
    resultsSection: document.getElementById('results-section'),
    resultsContainer: document.getElementById('results-container'),
    resetBtn: document.getElementById('reset-btn'),
    errorSection: document.getElementById('error-section'),
    errorText: document.getElementById('error-text'),
    errorCloseBtn: document.getElementById('error-close-btn')
};

// Initialize camera manager
cameraManager.initialize(elements.video, elements.canvas);

// Current state
let currentImageFile = null;

// Initialize app
async function init() {
    // Load glucose database
    await glucoseDB.loadDatabase();

    // Set up event listeners
    setupEventListeners();

    // Check for API key in localStorage or prompt user
    checkApiKey();
}

// Set up event listeners
function setupEventListeners() {
    // Camera controls
    elements.startCameraBtn.addEventListener('click', handleStartCamera);
    elements.captureBtn.addEventListener('click', handleCapturePhoto);
    elements.stopCameraBtn.addEventListener('click', handleStopCamera);
    elements.uploadBtn.addEventListener('click', () => elements.fileInput.click());
    elements.fileInput.addEventListener('change', handleFileSelect);

    // Analysis
    elements.analyzeBtn.addEventListener('click', handleAnalyze);

    // Reset
    elements.resetBtn.addEventListener('click', handleReset);

    // Error handling
    elements.errorCloseBtn.addEventListener('click', hideError);
}

// Check and set API key
function checkApiKey() {
    // Try to get from localStorage
    let apiKey = localStorage.getItem('clarifai_api_key');
    
    if (!apiKey) {
        // Prompt user for API key
        apiKey = prompt(
            'Please enter your Clarifai API key.\n\n' +
            'You can get a free API key at: https://www.clarifai.com/\n' +
            'Free tier: 1,000 API calls/month\n\n' +
            'Your key will be stored locally in your browser.'
        );
        
        if (apiKey && apiKey.trim()) {
            apiKey = apiKey.trim();
            localStorage.setItem('clarifai_api_key', apiKey);
            foodRecognitionService.setApiKey(apiKey);
        } else {
            showError('API key is required to use this app. Please refresh and enter your Clarifai API key.');
        }
    } else {
        foodRecognitionService.setApiKey(apiKey);
    }
}

// Handle start camera
async function handleStartCamera() {
    try {
        showLoading('Starting camera...');
        await cameraManager.startCamera();
        
        // Show camera preview
        elements.cameraPreview.style.display = 'block';
        elements.imagePreview.style.display = 'none';
        elements.startCameraBtn.style.display = 'none';
        elements.captureBtn.style.display = 'inline-block';
        elements.stopCameraBtn.style.display = 'inline-block';
        elements.uploadBtn.style.display = 'none';
        elements.analyzeBtnContainer.style.display = 'none';
        
        hideLoading();
        hideError();
    } catch (error) {
        hideLoading();
        showError(error.message);
    }
}

// Handle capture photo
function handleCapturePhoto() {
    try {
        const imageData = cameraManager.capturePhoto();
        
        // Show captured image
        elements.capturedImage.src = imageData;
        elements.cameraPreview.style.display = 'none';
        elements.imagePreview.style.display = 'block';
        elements.captureBtn.style.display = 'none';
        elements.stopCameraBtn.style.display = 'none';
        elements.analyzeBtnContainer.style.display = 'block';
        
        // Convert data URL to File for API
        currentImageFile = dataURLtoFile(imageData, 'captured-image.jpg');
        
        // Stop camera
        cameraManager.stopCamera();
    } catch (error) {
        showError('Failed to capture photo: ' + error.message);
    }
}

// Handle stop camera
function handleStopCamera() {
    cameraManager.stopCamera();
    elements.cameraPreview.style.display = 'none';
    elements.startCameraBtn.style.display = 'inline-block';
    elements.captureBtn.style.display = 'none';
    elements.stopCameraBtn.style.display = 'none';
    elements.uploadBtn.style.display = 'inline-block';
    elements.analyzeBtnContainer.style.display = 'none';
}

// Handle file select
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showError('Please select an image file.');
        return;
    }

    currentImageFile = file;

    // Display image
    const reader = new FileReader();
    reader.onload = (e) => {
        elements.capturedImage.src = e.target.result;
        elements.cameraPreview.style.display = 'none';
        elements.imagePreview.style.display = 'block';
        elements.analyzeBtnContainer.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

// Handle analyze
async function handleAnalyze() {
    if (!currentImageFile) {
        showError('No image selected. Please take a photo or upload an image.');
        return;
    }

    try {
        showLoading('Analyzing food...');
        hideError();
        hideResults();

        // Identify food using API
        const foodItems = await foodRecognitionService.identifyFood(currentImageFile);

        if (foodItems.length === 0) {
            hideLoading();
            showError('No food items detected in the image. Please try a clearer photo.');
            return;
        }

        // Get glucose info for each food item
        const results = foodItems.map(item => {
            const glucoseInfo = glucoseDB.getGlucoseInfo(item.name);
            return {
                ...item,
                glucoseInfo: glucoseInfo
            };
        });

        // Display results
        displayResults(results);
        hideLoading();
    } catch (error) {
        hideLoading();
        showError('Failed to analyze food: ' + error.message);
    }
}

// Display results
function displayResults(results) {
    elements.resultsContainer.innerHTML = '';

    results.forEach((item, index) => {
        const foodItemDiv = document.createElement('div');
        foodItemDiv.className = 'food-item';

        let html = `
            <h3>${item.name.charAt(0).toUpperCase() + item.name.slice(1)}</h3>
            <span class="confidence">${item.confidence}% confidence</span>
        `;

        if (item.glucoseInfo) {
            html += `
                <div class="glucose-info">
                    <h4>Glucose Information</h4>
                    <div class="glucose-metric">
                        <span class="metric-label">Glycemic Index (GI):</span>
                        <span class="metric-value">${item.glucoseInfo.glycemicIndex}</span>
                    </div>
                    <div class="glucose-metric">
                        <span class="metric-label">Glycemic Load (GL):</span>
                        <span class="metric-value">${item.glucoseInfo.glycemicLoad}</span>
                    </div>
                    <div class="glucose-metric">
                        <span class="metric-label">Serving Size:</span>
                        <span class="metric-value">${item.glucoseInfo.servingSize}</span>
                    </div>
                </div>
            `;
        } else {
            html += `
                <div class="glucose-info">
                    <p class="no-data">Glucose data not available for this food item.</p>
                </div>
            `;
        }

        foodItemDiv.innerHTML = html;
        elements.resultsContainer.appendChild(foodItemDiv);
    });

    elements.resultsSection.style.display = 'block';
    elements.cameraSection.style.display = 'none';
}

// Handle reset
function handleReset() {
    cameraManager.stopCamera();
    cameraManager.clearCapturedImage();
    currentImageFile = null;
    
    elements.cameraPreview.style.display = 'none';
    elements.imagePreview.style.display = 'none';
    elements.startCameraBtn.style.display = 'inline-block';
    elements.captureBtn.style.display = 'none';
    elements.stopCameraBtn.style.display = 'none';
    elements.uploadBtn.style.display = 'inline-block';
    elements.analyzeBtnContainer.style.display = 'none';
    elements.resultsSection.style.display = 'none';
    elements.cameraSection.style.display = 'block';
    elements.fileInput.value = '';
    
    hideError();
}

// Utility functions
function dataURLtoFile(dataurl, filename) {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
}

function showLoading(message) {
    if (message) {
        const loadingText = elements.loadingSection.querySelector('p');
        if (loadingText) loadingText.textContent = message;
    }
    elements.loadingSection.style.display = 'block';
    elements.cameraSection.style.display = 'none';
    elements.resultsSection.style.display = 'none';
}

function hideLoading() {
    elements.loadingSection.style.display = 'none';
}

function showError(message) {
    elements.errorText.textContent = message;
    elements.errorSection.style.display = 'block';
}

function hideError() {
    elements.errorSection.style.display = 'none';
}

function hideResults() {
    elements.resultsSection.style.display = 'none';
}

// Register service worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js')
            .then((registration) => {
                console.log('Service Worker registered:', registration);
            })
            .catch((error) => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

