# Victoria's Magical World 🌟

A beautiful, interactive personal website for Victoria Dunn, an 8-year-old girl who loves snowy owls, Harry Potter, and geocaching with rocks!

## 🦉 About the Website

This is a complete personal website built with React and Node.js that showcases Victoria's interests and provides fun interactive features for kids. The website features:

- **Beautiful snowy owl theme** with kid-friendly colors and animations
- **Interactive Harry Potter House Sorting Quiz** - Take a 5-question quiz to discover your Hogwarts house
- **Geocaching Rocks Guide** - Learn about painting and hiding rocks for treasure hunts
- **Fun Facts Page** - Random facts about owls, Harry Potter, and geocaching
- **About Me Section** - Victoria's personal information and contact form
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

## 🚀 Features

### Frontend (React)
- Modern React with hooks and functional components
- React Router for smooth navigation
- Beautiful CSS animations and transitions
- Responsive design with CSS Grid and Flexbox
- Kid-friendly UI with emojis and colorful elements

### Backend (Node.js/Express)
- Express server with API endpoints
- Fun facts API with random fact generation
- Static file serving for production
- CORS enabled for development

### Interactive Elements
- **House Sorting Quiz**: 5-question quiz that sorts users into Hogwarts houses
- **Fun Facts API**: Dynamic facts about owls, Harry Potter, and geocaching
- **Contact Form**: Simple form for visitors to send messages to Victoria
- **Hover Effects**: Interactive buttons and cards with smooth animations

## 📦 Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Setup Instructions

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd vdunn-com-react-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   # Start both frontend and backend together
   npm run dev
   
   # Or start them separately:
   # Terminal 1 - Backend server
   npm run server
   
   # Terminal 2 - React development server
   npm start
   ```

4. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🛠️ Available Scripts

- `npm start` - Starts the React development server
- `npm run build` - Builds the React app for production
- `npm run server` - Starts the Node.js backend server
- `npm run dev` - Starts both frontend and backend together
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App (not recommended)

## 📁 Project Structure

```
vdunn-com-react-site/
├── public/
│   ├── index.html          # Main HTML file
│   ├── favicon.ico         # Website icon
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/         # React components
│   │   ├── Navigation.js   # Navigation bar
│   │   ├── Home.js         # Landing page
│   │   ├── Geocaching.js   # Geocaching page
│   │   ├── SortingGame.js  # Harry Potter quiz
│   │   ├── FunFacts.js     # Fun facts page
│   │   └── AboutMe.js      # About Victoria page
│   ├── App.js              # Main App component
│   ├── App.css             # Main styles
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── server.js               # Express backend server
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## 🌐 API Endpoints

The backend provides these API endpoints:

- `GET /api/facts` - Returns 5 random fun facts
- `GET /api/facts/random` - Returns 1 random fun fact

## 🎨 Design Features

- **Color Scheme**: Blues and whites inspired by snowy owls
- **Typography**: Fredoka font for kid-friendly readability
- **Animations**: Smooth CSS transitions and keyframe animations
- **Responsive**: Mobile-first design that works on all devices
- **Accessibility**: Alt text for images, keyboard navigation support

## 🚀 Deployment

### Local Production Build
```bash
npm run build
npm run server
```

### Heroku Deployment
1. Create a Heroku account
2. Install Heroku CLI
3. Run these commands:
   ```bash
   heroku create your-app-name
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

### Netlify Deployment
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

### Vercel Deployment
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 🎯 Customization

### Adding New Fun Facts
Edit the `funFacts` array in `server.js` to add more facts.

### Changing Colors
Modify the CSS variables in `src/App.css` to change the color scheme.

### Adding New Pages
1. Create a new component in `src/components/`
2. Add the route to `src/App.js`
3. Add navigation link in `src/components/Navigation.js`

## 🐛 Troubleshooting

### Common Issues

**Port 3000 already in use:**
```bash
# Kill the process using port 3000
npx kill-port 3000
# Or use a different port
PORT=3001 npm start
```

**Backend not connecting:**
- Make sure the backend is running on port 5000
- Check that the proxy is set in package.json
- Verify CORS is enabled in server.js

**Build errors:**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📞 Support

If you encounter any issues or have questions about the website, please check the troubleshooting section above or create an issue in the repository.

## 🎉 Credits

- **Design**: Custom design inspired by snowy owls and magical themes
- **Images**: Unsplash for beautiful snowy owl photos
- **Fonts**: Google Fonts (Fredoka)
- **Icons**: Emoji icons for kid-friendly interface

---

**Made with ❤️ for Victoria Dunn**

*This website celebrates the joy of being 8 years old and loving the magical things in life!*
