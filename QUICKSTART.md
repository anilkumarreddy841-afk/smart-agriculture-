# Quick Start Guide

## 🚀 Get Running in 2 Minutes

### Step 1: Install Node.js
If you don't have Node.js installed:
1. Go to https://nodejs.org/
2. Download and install LTS version
3. Verify: Open terminal and run `node --version`

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

Your browser should automatically open to `http://localhost:3000`

## 🎯 Explore the App

### Pages to Visit
1. **Home** - `/` (Main landing page with all features)
2. **Find Experts** - `/experts` (Browse certified experts)
3. **Disease Upload** - `/disease-upload` (AI diagnosis demo)
4. **Expert Profile** - `/expert/1` (View expert details)
5. **About** - `/about` (Company information)
6. **Contact** - `/contact` (Contact form)
7. **Login** - `/login`
8. **Register** - `/register`

### Dashboards (Use Demo Data)
- Farmer Dashboard: `/dashboard/farmer`
- Expert Dashboard: `/dashboard/expert`

## 📁 What's Included

✅ **13 Complete Pages** with fully designed UI
✅ **11 Reusable Components** with animations
✅ **Responsive Design** for all devices
✅ **Premium Animations** with Framer Motion
✅ **Tailwind CSS** styling system
✅ **React Router** for navigation
✅ **Lucide Icons** for all icons
✅ **Placeholder Data** ready for API integration

## 🎨 Customize

### Colors
Edit `tailwind.config.js` to change:
- Primary Green: `#2E7D32`
- Secondary Green: `#66BB6A`
- Accent Gold: `#F9A825`

### Fonts
Currently using:
- Poppins (headings)
- Inter (body text)

### Images
Replace placeholder images in components with your own URLs

## 🔧 Common Commands

```bash
# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check syntax
npm run lint
```

## 📚 File Organization

```
src/
├── components/          # Reusable sections
├── pages/              # Full page components
├── App.jsx             # Routing setup
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🌐 Production Build

When ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with optimized production files ready to deploy to:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static host

## 🤝 Next Steps

1. **Install and run** - Follow steps above
2. **Explore pages** - Click through all routes
3. **Customize styling** - Modify colors and fonts
4. **Add backend** - Replace placeholder data with API calls
5. **Deploy** - Build and upload to production

## 📖 Documentation

- See `README.md` for full project overview
- See `SETUP.md` for detailed setup instructions
- Check component files for implementation details

## ❓ Need Help?

1. Check the browser console for errors (F12)
2. Verify Node.js is installed (`node --version`)
3. Make sure npm install completed without errors
4. Clear cache: `npm cache clean --force`
5. Try again: `npm install && npm run dev`

## 🎉 You're Ready!

Your premium agricultural app is now running! 

Next, consider:
- Adding real authentication
- Connecting to a backend API
- Integrating payment gateway
- Adding more animations
- Testing on different devices

---

**Built with ❤️ - Enjoy building!**
