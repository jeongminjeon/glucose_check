// Camera Management
class CameraManager {
    constructor() {
        this.video = null;
        this.canvas = null;
        this.stream = null;
        this.capturedImageData = null;
    }

    initialize(videoElement, canvasElement) {
        this.video = videoElement;
        this.canvas = canvasElement;
    }

    // Request camera access and start video stream
    async startCamera() {
        try {
            // Check if browser supports getUserMedia
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                throw new Error('Camera API not supported in this browser');
            }

            // Request camera access
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'environment', // Use back camera on mobile
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                }
            });

            // Set video source
            this.video.srcObject = this.stream;
            await this.video.play();

            return true;
        } catch (error) {
            console.error('Camera error:', error);
            
            let errorMessage = 'Failed to access camera. ';
            if (error.name === 'NotAllowedError') {
                errorMessage += 'Please allow camera access in your browser settings.';
            } else if (error.name === 'NotFoundError') {
                errorMessage += 'No camera found on this device.';
            } else if (error.name === 'NotReadableError') {
                errorMessage += 'Camera is already in use by another application.';
            } else {
                errorMessage += error.message || 'Unknown error occurred.';
            }
            
            throw new Error(errorMessage);
        }
    }

    // Stop camera stream
    stopCamera() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        if (this.video) {
            this.video.srcObject = null;
        }
    }

    // Capture photo from video stream
    capturePhoto() {
        if (!this.video || !this.canvas) {
            throw new Error('Camera not initialized');
        }

        // Set canvas dimensions to match video
        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;

        // Draw video frame to canvas
        const ctx = this.canvas.getContext('2d');
        ctx.drawImage(this.video, 0, 0);

        // Get image data
        this.capturedImageData = this.canvas.toDataURL('image/jpeg', 0.9);
        
        return this.capturedImageData;
    }

    // Get captured image as data URL
    getCapturedImageData() {
        return this.capturedImageData;
    }

    // Clear captured image
    clearCapturedImage() {
        this.capturedImageData = null;
        if (this.canvas) {
            const ctx = this.canvas.getContext('2d');
            ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// Create global instance
const cameraManager = new CameraManager();


