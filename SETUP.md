# Setup Guide - Farmers Market

## Prerequisites

Before you can run this project, you need to have the following installed:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` and `npm --version`

2. **Git** (optional but recommended)
   - Download from: https://git-scm.com/

## Installation Steps

### 1. Navigate to the project directory
```bash
cd /path/to/Farmers\ Market
```

### 2. Install dependencies
```bash
npm install
```

This will install all required packages:
- React 18
- React Router DOM 6
- Tailwind CSS 3
- Framer Motion 10
- Lucide React
- Vite 4

### 3. Start the development server
```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

## Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linter (if configured)
npm run lint
```

## Project Structure

```
Farmers Market/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Page components
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles with Tailwind
├── index.html              # HTML template
├── package.json            # Project dependencies
├── tailwind.config.js      # Tailwind CSS configuration
├── vite.config.js          # Vite build configuration
├── postcss.config.js       # PostCSS configuration
└── README.md               # Project documentation
```

## Features Included

✅ **13 Complete Pages**
- Home with hero, features, timeline, testimonials
- About, Experts directory, Disease upload
- Expert profile and booking
- Farmer & Expert dashboards
- Community, Contact, Login/Register

✅ **11 Reusable Components**
- Sticky navbar with scroll detection
- Premium footer with newsletter
- Animated sections (Features, Timeline, Diseases, Testimonials)
- Statistics with counters
- Community preview
- FAQ accordion

✅ **Premium UI/UX**
- Nature-inspired green color palette
- Smooth animations with Framer Motion
- Responsive design (mobile, tablet, desktop)
- Glassmorphism effects
- Premium hover states

✅ **Modern Tech Stack**
- React 18 with hooks
- Tailwind CSS for styling
- Framer Motion for animations
- Lucide React for icons
- React Router for navigation
- Vite for fast development

## Development Workflow

1. **Make changes** to any file in `src/`
2. **Hot reload** - Changes appear immediately in the browser
3. **Build** - Run `npm run build` when ready for production
4. **Deploy** - Deploy the `dist/` folder to your hosting

## Customization

### Colors
Edit `tailwind.config.js` to change the color palette:
```javascript
colors: {
  primary: '#2E7D32',      // Dark Green
  secondary: '#66BB6A',    // Light Green
  accent: '#F9A825',       // Gold
}
```

### Typography
Fonts are defined in `tailwind.config.js`:
- Headings: Poppins Bold
- Body: Inter

### Images
Replace placeholder images from unsplash.com with your own in:
- Component JSX files
- Update image URLs

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Performance Tips

1. **Optimize Images**: Use compressed formats (WebP)
2. **Code Splitting**: React Router automatically code-splits by page
3. **Lazy Loading**: Implement with React.lazy() for components
4. **Production Build**: Always use `npm run build` for production

## Troubleshooting

### Port 3000 already in use
```bash
# Use a different port
npm run dev -- --port 3001
```

### Dependencies not installing
```bash
# Clear npm cache and reinstall
npm cache clean --force
npm install
```

### Hot reload not working
```bash
# Restart the dev server
# Press Ctrl+C to stop
npm run dev
```

## Next Steps for Backend Integration

When ready to integrate with a backend:

1. Create API client utilities in `src/utils/api.js`
2. Replace placeholder data with API calls
3. Implement proper authentication
4. Add environment variables in `.env`
5. Set up error handling and loading states

## Backend API Endpoints (To be implemented)

```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/forgot-password
GET    /api/experts
GET    /api/experts/:id
POST   /api/consultations/book
GET    /api/consultations/:farmerId
POST   /api/disease/analyze
GET    /api/diseases
GET    /api/community/discussions
POST   /api/contact
```

## Environment Variables

Create a `.env.local` file for local development:
```
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=Farmers Market
```

## Deployment Options

- **Vercel**: Recommended for Vite projects
- **Netlify**: Great for React apps
- **GitHub Pages**: For static hosting
- **AWS S3 + CloudFront**: For scalability

## Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com/)
- [Vite Documentation](https://vitejs.dev)

## Support

For issues or questions:
- Check README.md for general information
- Review component comments for implementation details
- Check browser console for errors
- Verify all dependencies are installed

## License

This project is part of the Farmers Market platform.

---

**Happy coding! 🚀**
