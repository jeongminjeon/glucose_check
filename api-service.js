// Food Recognition API Service
class FoodRecognitionService {
    constructor() {
        // API key should be set before using the service
        // For production, this should be stored securely (environment variable or backend)
        this.apiKey = '';
        this.apiUrl = 'https://api.clarifai.com/v2/models/food-item-recognition/outputs';
    }

    setApiKey(key) {
        this.apiKey = key;
    }

    // Convert image file to base64
    async imageToBase64(imageFile) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                // Remove data URL prefix (data:image/...;base64,)
                const base64 = reader.result.split(',')[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(imageFile);
        });
    }

    // Convert image element to base64
    async imageElementToBase64(imageElement) {
        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            canvas.width = imageElement.width || imageElement.naturalWidth;
            canvas.height = imageElement.height || imageElement.naturalHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(imageElement, 0, 0);
            const base64 = canvas.toDataURL('image/jpeg', 0.9).split(',')[1];
            resolve(base64);
        });
    }

    // Identify food in image
    async identifyFood(imageFileOrElement) {
        if (!this.apiKey) {
            throw new Error('API key not set. Please configure your Clarifai API key.');
        }

        let base64Image;

        // Handle both File objects and image elements
        if (imageFileOrElement instanceof File) {
            base64Image = await this.imageToBase64(imageFileOrElement);
        } else if (imageFileOrElement instanceof HTMLImageElement || 
                   imageFileOrElement instanceof HTMLCanvasElement) {
            base64Image = await this.imageElementToBase64(imageFileOrElement);
        } else {
            throw new Error('Invalid image format. Expected File, Image, or Canvas element.');
        }

        const requestBody = {
            inputs: [
                {
                    data: {
                        image: {
                            base64: base64Image
                        }
                    }
                }
            ]
        };

        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Key ${this.apiKey}`
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(
                    errorData.status?.description || 
                    `API request failed: ${response.status} ${response.statusText}`
                );
            }

            const data = await response.json();
            return this.parseResponse(data);
        } catch (error) {
            console.error('Food recognition error:', error);
            throw error;
        }
    }

    // Parse Clarifai API response
    parseResponse(data) {
        const foodItems = [];

        try {
            const outputs = data.outputs || [];
            if (outputs.length === 0) {
                return foodItems;
            }

            const concepts = outputs[0].data?.concepts || [];
            
            concepts.forEach(concept => {
                foodItems.push({
                    name: concept.name,
                    confidence: Math.round(concept.value * 100) // Convert to percentage
                });
            });

            // Sort by confidence (highest first)
            foodItems.sort((a, b) => b.confidence - a.confidence);

        } catch (error) {
            console.error('Error parsing API response:', error);
        }

        return foodItems;
    }
}

// Create global instance
const foodRecognitionService = new FoodRecognitionService();


