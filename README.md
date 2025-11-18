# Glucose Check App

A web-based application that allows you to check glucose load by taking a picture of your food. The app uses AI-powered food recognition to identify food items and displays their glycemic index and glycemic load information.

## Features

- 📷 Take photos using your phone's camera
- 📁 Upload images from your device
- 🤖 AI-powered food recognition using Clarifai API
- 📊 Display glycemic index (GI) and glycemic load (GL) for identified foods
- 📱 Works on any device with a modern browser
- 🔄 Can be installed as a Progressive Web App (PWA)

## Setup Instructions

### 1. Get a Clarifai API Key

1. Go to [Clarifai.com](https://www.clarifai.com/)
2. Sign up for a free account
3. Navigate to your account settings to get your API key
4. Free tier includes 1,000 API calls per month

### 2. Configure the API Key

When you first open the app, you'll be prompted to enter your Clarifai API key. The key will be stored locally in your browser.

Alternatively, you can manually set it in the browser console:
```javascript
localStorage.setItem('clarifai_api_key', 'YOUR_API_KEY_HERE');
```

### 3. Run the App

#### Option A: Local Development (Required for Camera Access)

**Important**: Camera access requires HTTPS or localhost, so you need a local server. Choose one method:

**Method 1: VS Code with Live Server (Easiest)**
1. Install [VS Code](https://code.visualstudio.com/)
2. Open the project folder in VS Code
3. Install the "Live Server" extension
4. Right-click on `index.html` → Select "Open with Live Server"
5. The app will open in your browser automatically

**Method 2: Python (if installed)**
- Windows: `py -m http.server 8000` or `python -m http.server 8000`
- Then open: `http://localhost:8000`

**Method 3: Node.js (if installed)**
- Run: `npx http-server`
- Then open the URL shown (usually `http://localhost:8080`)

**Method 4: Simple HTTP Server (No Installation)**
1. Download a simple HTTP server tool like [Mongoose](https://mongoose.ws/) or [Caddy](https://caddyserver.com/)
2. Run it in the project folder
3. Open the local URL in your browser

#### Option B: Deploy to Web Hosting

Deploy all files to any web hosting service:
- **GitHub Pages**: Free hosting for static sites
- **Netlify**: Free hosting with HTTPS
- **Vercel**: Free hosting for web apps
- Any web server with HTTPS (required for camera access)

### 4. Access on Mobile

1. Open the app URL in your mobile browser
2. For best experience, add to home screen:
   - **iOS Safari**: Tap Share → Add to Home Screen
   - **Android Chrome**: Tap Menu → Add to Home Screen

## How to Use

1. **Start Camera** or **Upload Image**: Choose to take a photo or upload an existing image
2. **Capture/Select Photo**: Take a photo of your food or select an image
3. **Analyze Food**: Click "Analyze Food" to identify food items
4. **View Results**: See identified foods with their glucose information
5. **Take Another Photo**: Click "Take Another Photo" to start over

## File Structure

```
glucose_check/
├── index.html              # Main HTML file
├── styles.css              # Styling
├── app.js                  # Main application logic
├── camera.js               # Camera/image capture functionality
├── api-service.js          # Clarifai API integration
├── glucose-database.js     # Glucose data lookup
├── glucose_data.json       # Glucose/glycemic index database
├── manifest.json           # PWA manifest
├── service-worker.js       # PWA service worker
└── README.md              # This file
```

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari (iOS and macOS)
- Mobile browsers (iOS Safari, Chrome Mobile)

**Note**: Camera access requires HTTPS (or localhost for development).

## API Usage

The app uses the Clarifai Food Recognition model to identify food items in images. Each API call counts toward your monthly limit.

## Glucose Database

The app includes a database of common foods with their:
- Glycemic Index (GI): How quickly a food raises blood sugar
- Glycemic Load (GL): Takes into account the amount of food consumed
- Serving Size: Standard serving size for the food

The database can be extended by adding more entries to `glucose_data.json`.

## Troubleshooting

### Camera not working
- Ensure you've granted camera permissions in your browser
- Use HTTPS (required for camera access)
- Try a different browser

### API errors
- Verify your API key is correct
- Check your API usage limits
- Ensure you have an internet connection

### No food detected
- Try a clearer photo with better lighting
- Ensure the food is clearly visible
- Try a different angle

## License

This project is open source and available for personal use.

## Support

For issues or questions, please check:
- Clarifai API documentation: https://docs.clarifai.com/
- Browser compatibility for camera API

