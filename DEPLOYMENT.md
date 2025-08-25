# 🚀 Deployment Guide for Victoria's Magical World

This guide will help you deploy Victoria's website to various platforms.

## 📋 Prerequisites

Before deploying, make sure you have:
- Node.js installed (version 14 or higher)
- Git installed
- A GitHub account (for most deployment options)

## 🏠 Local Production Build

To test the production build locally:

```bash
# Build the React app
npm run build

# Start the production server
npm run server

# Visit http://localhost:5000
```

## ☁️ Heroku Deployment

### Option 1: Using Heroku CLI

1. **Install Heroku CLI**
   ```bash
   # Windows
   winget install --id=Heroku.HerokuCLI
   
   # macOS
   brew tap heroku/brew && brew install heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create a new Heroku app**
   ```bash
   heroku create victoria-magical-world
   ```

4. **Deploy the app**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

5. **Open your app**
   ```bash
   heroku open
   ```

### Option 2: Using Heroku Dashboard

1. Go to [Heroku Dashboard](https://dashboard.heroku.com/)
2. Click "New" → "Create new app"
3. Connect your GitHub repository
4. Enable automatic deploys
5. Deploy!

## 🌐 Netlify Deployment

### Option 1: Drag & Drop

1. Build your project locally:
   ```bash
   npm run build
   ```

2. Go to [Netlify](https://netlify.com/)
3. Drag and drop the `build` folder to deploy

### Option 2: Git Integration

1. Go to [Netlify](https://netlify.com/)
2. Click "New site from Git"
3. Connect your GitHub repository
4. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
5. Deploy!

## ⚡ Vercel Deployment

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** and your site will be live!

## 🐳 Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 5000

CMD ["npm", "run", "server"]
```

Build and run:
```bash
docker build -t victoria-website .
docker run -p 5000:5000 victoria-website
```

## 🔧 Environment Variables

For production, you might want to set these environment variables:

- `NODE_ENV=production`
- `PORT=5000` (or let the platform set it)

### Heroku
```bash
heroku config:set NODE_ENV=production
```

### Netlify
Add in the Netlify dashboard under Site settings → Environment variables.

### Vercel
Add in the Vercel dashboard under Project settings → Environment variables.

## 🐛 Troubleshooting

### Common Issues

**Build fails on Heroku:**
- Make sure `engines` is set in package.json:
  ```json
  {
    "engines": {
      "node": "16.x"
    }
  }
  ```

**Static files not loading:**
- Check that the `build` folder is being served correctly
- Verify the `static` middleware in server.js

**API endpoints not working:**
- Ensure CORS is properly configured
- Check that the proxy is set up correctly

**Port issues:**
- Make sure the server uses `process.env.PORT` for production

## 📊 Performance Optimization

### For Production

1. **Enable compression**
   ```bash
   npm install compression
   ```

2. **Add to server.js:**
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

3. **Set cache headers**
   ```javascript
   app.use(express.static(path.join(__dirname, 'build'), {
     maxAge: '1y'
   }));
   ```

## 🔒 Security Considerations

1. **HTTPS**: Most platforms provide HTTPS automatically
2. **Environment variables**: Never commit sensitive data
3. **CORS**: Configure properly for production
4. **Rate limiting**: Consider adding rate limiting for API endpoints

## 📈 Monitoring

### Heroku
- Use Heroku logs: `heroku logs --tail`
- Set up monitoring add-ons

### Netlify
- Built-in analytics and monitoring
- Function logs in dashboard

### Vercel
- Built-in analytics
- Function logs in dashboard

## 🎉 Success!

Once deployed, your website will be live and accessible to the world! Victoria's magical world will be available for everyone to enjoy.

---

**Need help?** Check the main README.md file for more troubleshooting tips!
