# Quick Start Guide - Windows

## Easiest Way to Run the App

### Option 1: VS Code with Live Server (Recommended - No Command Line Needed)

1. **Download and Install VS Code**
   - Go to: https://code.visualstudio.com/
   - Download and install VS Code

2. **Install Live Server Extension**
   - Open VS Code
   - Click the Extensions icon (or press `Ctrl+Shift+X`)
   - Search for "Live Server" by Ritwick Dey
   - Click "Install"

3. **Open Your Project**
   - In VS Code: File → Open Folder
   - Select the `glucose_check` folder

4. **Start the Server**
   - Right-click on `index.html` in VS Code
   - Select "Open with Live Server"
   - Your browser will open automatically!

5. **Enter Your API Key**
   - When prompted, enter your Clarifai API key
   - Get one free at: https://www.clarifai.com/

### Option 2: If You Have Python Installed

If Python is installed but not working, try:

1. Open PowerShell or Command Prompt in the project folder
2. Try these commands one by one:
   ```
   py -m http.server 8000
   ```
   OR
   ```
   python3 -m http.server 8000
   ```
   OR
   ```
   python -m http.server 8000
   ```

3. If one works, open your browser and go to: `http://localhost:8000`

### Option 3: Install Python (If Not Installed)

1. Go to: https://www.python.org/downloads/
2. Download Python 3.x for Windows
3. **Important**: During installation, check "Add Python to PATH"
4. After installation, restart your computer
5. Then use Option 2 above

### Option 4: Use Online Hosting (No Local Server Needed)

Deploy to free hosting - no local server required:

1. **GitHub Pages** (Free)
   - Create a GitHub account
   - Create a new repository
   - Upload all files
   - Enable GitHub Pages in settings
   - Access your app via the GitHub Pages URL

2. **Netlify** (Free)
   - Go to: https://www.netlify.com/
   - Sign up for free
   - Drag and drop your project folder
   - Get instant HTTPS URL

## Troubleshooting

**"Python was not found" error:**
- Python might not be installed
- Python might not be in your PATH
- Try using VS Code Live Server instead (Option 1)

**Camera not working:**
- Make sure you're using a local server (not opening file directly)
- Grant camera permissions when browser asks
- Try a different browser (Chrome recommended)

**API errors:**
- Check your API key is correct
- Verify you have internet connection
- Check your API usage limits at clarifai.com

## Need Help?

- Camera requires HTTPS or localhost (that's why you need a server)
- VS Code Live Server is the easiest option for beginners
- All methods work the same - just different ways to start a server


