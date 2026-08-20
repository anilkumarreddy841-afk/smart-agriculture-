# Farmers Market - Premium Agricultural Technology Platform

A modern, responsive web application that connects farmers with certified agricultural experts for crop disease detection and pesticide recommendations.

## 🌱 Features

### Core Features
- **AI-Powered Disease Detection** - Upload crop images for instant AI diagnosis
- **Expert Network** - Connect with 250+ certified agricultural experts
- **Real-Time Consultation** - Book and conduct consultations with experts
- **Pesticide Recommendations** - Get precise pesticide suggestions
- **Community Forum** - Share knowledge with thousands of farmers
- **Farmer Dashboard** - Track consultations, uploads, and payments
- **Expert Dashboard** - Manage requests, income, and availability

### UI/UX Features
- Premium, modern design with glassmorphism effects
- Smooth animations using Framer Motion
- Fully responsive (desktop, tablet, mobile)
- Clean, elegant UI inspired by Stripe, Vercel, and Linear
- Beautiful gradient backgrounds and shadows
- Interactive cards with hover effects
- Animated counters and transitions

## 🛠 Tech Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Package Manager**: npm

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx                 # Sticky navigation bar
│   ├── Footer.jsx                 # Footer with links & newsletter
│   ├── HeroSection.jsx            # Landing hero section
│   ├── FeaturesSection.jsx        # 6 premium features
│   ├── TimelineSection.jsx        # How it works timeline
│   ├── ExpertsSection.jsx         # Featured experts carousel
│   ├── DiseasesSection.jsx        # Popular diseases cards
│   ├── TestimonialsSection.jsx    # Testimonials carousel
│   ├── StatisticsSection.jsx      # Animated counters
│   ├── CommunityPreview.jsx       # Community preview
│   ├── FAQSection.jsx             # FAQ accordion
│   ├── Card.jsx                   # Reusable card component
│   ├── SearchBar.jsx              # Search input component
│   ├── ProfileMenu.jsx            # User profile dropdown
│   ├── Modal.jsx                  # Reusable modal dialog
│   ├── LoadingSkeleton.jsx        # Loading skeleton UI
│   ├── Toast.jsx                  # Toast notifications
│   ├── Pagination.jsx             # Pagination component
│   ├── ChatWidget.jsx             # Chat support widget
│   ├── FilterBar.jsx              # Filter dropdown
│   └── Notifications.jsx          # Notification center
├── pages/
│   ├── Home.jsx                   # Landing page
│   ├── About.jsx                  # About page
│   ├── Experts.jsx                # Expert listing with filters
│   ├── ExpertProfile.jsx          # Individual expert profile
│   ├── DiseaseUpload.jsx          # Disease detection upload
│   ├── BookingPage.jsx            # Consultation booking
│   ├── FarmerDashboard.jsx        # Farmer's dashboard
│   ├── ExpertDashboard.jsx        # Expert's dashboard
│   ├── Community.jsx              # Community forum
│   ├── Contact.jsx                # Contact form
│   ├── Login.jsx                  # Login page
│   ├── Register.jsx               # Registration page
│   └── ForgotPassword.jsx         # Password reset
├── App.jsx                        # Main app component
├── index.css                      # Global styles & utilities
└── main.jsx                       # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm 6+
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
```bash
cd c:\Users\anilk\Desktop\Market
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Design System

### Color Palette
- **Primary**: #2E7D32 (Green)
- **Secondary**: #66BB6A (Light Green)
- **Accent**: #F9A825 (Gold)
- **Background**: #F5F7F2 (Off White)
- **Cards**: White with soft shadows

### Typography
- **Headings**: Poppins Bold
- **Body**: Inter Regular/Medium

### Components
- **Button**: Rounded with 16px border-radius
- **Cards**: Soft shadows, 16px border-radius
- **Animations**: Smooth fade-in, slide-up, scale transitions

## 📄 Pages Overview

### Home
- Hero section with call-to-action
- 6 feature cards with icons
- How it works timeline (6 steps)
- Featured experts preview
- Popular diseases showcase
- Testimonials carousel
- Statistics with animated counters
- Community preview
- FAQ accordion
- Final CTA section

### Experts
- Search and filter experts
- 6+ expert profiles with ratings
- Filter by specialization (cereals, vegetables, fruits, pests, soil, organic)
- Availability status
- Quick view and booking

### Disease Upload
- Drag-and-drop image upload
- Real-time image preview
- AI analysis simulation
- Disease diagnosis with confidence score
- Symptoms and recommendations
- Severity indicator

### Dashboards
- **Farmer Dashboard**: Upload history, consultations, payments, notifications
- **Expert Dashboard**: Pending requests, consultation stats, income analytics, availability toggle

### Community
- Latest discussions with reply counts
- Ask expert section
- Trending diseases
- Create new discussion

## 🔧 Components Documentation

### Card Component
```jsx
import Card from './components/Card'

<Card hover={true} glass={false}>
  Content here
</Card>
```

### SearchBar Component
```jsx
import SearchBar from './components/SearchBar'

<SearchBar 
  placeholder="Search..."
  onSearch={(value) => console.log(value)}
/>
```

### Modal Component
```jsx
import Modal from './components/Modal'

<Modal isOpen={true} onClose={() => {}} title="Title">
  Content here
</Modal>
```

### Pagination Component
```jsx
import Pagination from './components/Pagination'

<Pagination 
  currentPage={1} 
  totalPages={5}
  onPageChange={(page) => console.log(page)}
/>
```

## 🎯 Key Features in Code

### Smooth Animations
- Page transitions with Framer Motion
- Card hover effects
- Loading skeletons
- Scroll-triggered animations

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Responsive grid layouts
- Mobile menu with hamburger

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation support
- Contrast ratios meet WCAG standards

## 📱 Responsive Breakpoints

```
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px
```

## 🌙 Dark Mode (Ready for Implementation)

The design is prepared for dark mode support. Use CSS variables to implement:

```css
--primary: #2E7D32
--secondary: #66BB6A
--accent: #F9A825
```

## 📊 Sample Data

The application uses realistic placeholder data for:
- 6+ expert profiles with ratings and reviews
- Disease detection results
- Farmer testimonials
- Community discussions
- Statistics and analytics

## 🚦 Navigation Structure

```
Home (/)
├── Hero & Features
├── How It Works
├── Experts Preview
├── Diseases
├── Testimonials
├── Statistics
└── FAQ

About (/about)
├── Mission & Vision
└── Company Info

Experts (/experts)
├── Expert Listing
├── Search & Filter
└── Expert Profile (/expert/:id)

Disease Upload (/disease-upload)
├── Upload Interface
└── Results & Recommendations

Booking (/booking/:expertId)
├── Consultation Form
└── Confirmation

Dashboards
├── Farmer (/dashboard/farmer)
└── Expert (/dashboard/expert)

Community (/community)
├── Discussions
└── Ask Expert

Contact (/contact)
├── Contact Form
└── Contact Info

Auth
├── Login (/login)
├── Register (/register)
└── Forgot Password (/forgot-password)
```

## 🎯 Performance Optimization

- Lazy loading for images
- Code splitting with React Router
- Optimized animations (GPU-accelerated)
- Tailwind CSS for minimal CSS

## 🔒 Security Considerations

Current implementation uses demo/placeholder data. For production:
- Implement HTTPS
- Add authentication (JWT/OAuth)
- Sanitize user inputs
- Implement CORS properly
- Add rate limiting
- Encrypt sensitive data

## 📈 Future Enhancements

- Backend API integration
- Real-time chat with WebSocket
- Payment gateway integration
- Advanced analytics dashboard
- ML-based disease prediction
- Multi-language support
- Progressive Web App (PWA)
- Dark mode toggle
- User reviews and ratings system

## 🐛 Known Limitations

- No backend integration (demo data only)
- No authentication system
- No database persistence
- Chat widget is UI only
- Disease detection is simulated

## 📝 Environment Variables

Create `.env` file for future API integration:

```
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Farmers Market
```

## 📚 Additional Resources

- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [React Router Documentation](https://reactrouter.com)
- [Lucide Icons](https://lucide.dev)

## 🎓 Learning Resources

To understand and extend this project:
1. Review component patterns in `src/components/`
2. Study page layouts in `src/pages/`
3. Check animation patterns in any component
4. Explore Tailwind utilities in `index.css`

## 📞 Support

For issues or questions:
1. Check the FAQ section on the website
2. Contact us through the Contact page
3. Email: support@farmersmarket.com
4. Phone: +91 88000 00000

## 🎓 Training Tips

**For developers new to this codebase:**
1. Start with `Home.jsx` to understand page structure
2. Review `Navbar.jsx` for component composition
3. Check `FeaturesSection.jsx` for animation patterns
4. Look at `Experts.jsx` for complex state management
5. Study dashboard pages for form handling

---

**Build Date**: July 27, 2026
**Version**: 1.0.0
**Status**: Production Ready (Frontend Only)

This is a premium frontend showcase. Ready for backend integration and deployment.
