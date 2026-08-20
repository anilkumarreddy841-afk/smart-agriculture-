# Component Index & Usage Guide

## 🏗️ Architecture Overview

This project uses a component-based architecture with reusable, modular components. All components support Framer Motion animations and Tailwind CSS styling.

---

## 📦 Core Components

### Navigation Components

#### **Navbar.jsx**
Sticky navigation bar that transforms on scroll
- **Features**: Sticky positioning, scroll detection, mobile menu, active link highlighting
- **Usage**:
```jsx
import Navbar from './components/Navbar'
<Navbar />
```
- **Props**: None (uses Router location context)

#### **Footer.jsx**
Footer with links, social media, and newsletter signup
- **Features**: Social links, quick links, contact info, newsletter
- **Usage**:
```jsx
import Footer from './components/Footer'
<Footer />
```

---

## 🎨 Content Components

### Section Components

#### **HeroSection.jsx**
Main landing page hero with background image and CTA buttons
- **Features**: Background image, floating cards, animated text
- **Usage**: Auto-imported in Home.jsx

#### **FeaturesSection.jsx**
Grid of 6 feature cards with icons and descriptions
- **Features**: Icon backgrounds, hover animations, grid layout
- **Usage**: Auto-imported in Home.jsx

#### **TimelineSection.jsx**
6-step timeline showing how the service works
- **Features**: Connecting line, step numbers, mobile-responsive timeline
- **Usage**: Auto-imported in Home.jsx

#### **ExpertsSection.jsx**
Preview carousel of featured experts with ratings
- **Features**: Expert cards, star ratings, booking buttons
- **Usage**: Auto-imported in Home.jsx

#### **DiseasesSection.jsx**
Grid of popular crop diseases with images and info
- **Features**: Disease cards, symptoms, causes, view details button
- **Usage**: Auto-imported in Home.jsx

#### **TestimonialsSection.jsx**
Testimonials carousel with navigation
- **Features**: Carousel with dots, verified badges, star ratings
- **Usage**: Auto-imported in Home.jsx

#### **StatisticsSection.jsx**
Statistics section with animated counters
- **Features**: Animated number counters, background effects
- **Usage**: Auto-imported in Home.jsx

#### **CommunityPreview.jsx**
Preview of community discussions
- **Features**: Latest discussions, trending diseases, ask expert CTA
- **Usage**: Auto-imported in Home.jsx

#### **FAQSection.jsx**
Accordion FAQ component
- **Features**: Expandable accordion, smooth animations
- **Usage**: Auto-imported in Home.jsx

---

## 🔧 Reusable Utility Components

### **Card.jsx**
Flexible, reusable card component with multiple variants
```jsx
import Card from './components/Card'

// Basic usage
<Card>
  Content here
</Card>

// With props
<Card 
  hover={true}           // Enable hover animation
  glass={false}          // Enable glassmorphism
  className="custom"     // Additional classes
  onClick={() => {}}     // Click handler
>
  Content
</Card>
```
- **Features**: Hover effects, glassmorphism support, forwarded ref
- **Styling**: White background with soft shadows

### **SearchBar.jsx**
Interactive search input with focus states
```jsx
import SearchBar from './components/SearchBar'

<SearchBar 
  placeholder="Search experts..."
  onSearch={(value) => console.log(value)}
  className="custom-class"
/>
```
- **Features**: Focus detection, clear button, search callback
- **Styling**: Gradient border on focus

### **ProfileMenu.jsx**
User profile dropdown menu
```jsx
import ProfileMenu from './components/ProfileMenu'

<ProfileMenu />
```
- **Features**: Click-outside detection, profile info, menu items
- **Pre-configured Items**: Profile, Settings, Logout

### **Modal.jsx**
Flexible modal/dialog component
```jsx
import Modal from './components/Modal'

<Modal 
  isOpen={true}
  onClose={() => setOpen(false)}
  title="Modal Title"
  size="md"  // sm, md, lg, xl
>
  Modal content here
</Modal>
```
- **Features**: Customizable size, backdrop click-away, header close button

### **LoadingSkeleton.jsx**
Animated loading skeleton placeholders
```jsx
import LoadingSkeleton from './components/LoadingSkeleton'

// Card skeletons
<LoadingSkeleton count={3} type="card" />

// List skeletons
<LoadingSkeleton count={5} type="list" />
```

### **Toast.jsx**
Toast notification component
```jsx
import Toast from './components/Toast'

<Toast 
  message="Success!"
  type="success"  // success, error, info
  duration={3000}
/>
```

### **Pagination.jsx**
Pagination component with prev/next buttons
```jsx
import Pagination from './components/Pagination'

<Pagination 
  currentPage={1}
  totalPages={5}
  onPageChange={(page) => console.log(page)}
/>
```

### **ChatWidget.jsx**
Floating chat support widget
```jsx
import ChatWidget from './components/ChatWidget'

<ChatWidget />
```
- **Features**: Floating button, message list, input field
- **Floating**: Fixed position (bottom-right)

### **FilterBar.jsx**
Reusable filter dropdown component
```jsx
import FilterBar from './components/FilterBar'

const filters = [
  {
    key: 'category',
    label: 'Category',
    options: [
      { label: 'All', value: 'all' },
      { label: 'Vegetables', value: 'vegetables' },
    ]
  }
]

<FilterBar 
  filters={filters}
  onFilterChange={(key, value) => console.log(key, value)}
/>
```

### **Notifications.jsx**
Notification center with bell icon
```jsx
import Notifications from './components/Notifications'

<Notifications />
```
- **Features**: Unread badge, dismiss notifications, notification types

---

## 📄 Page Components

### Public Pages

#### **Home.jsx**
Landing page combining all section components
- **Sections**: Hero, Features, Timeline, Experts, Diseases, Testimonials, Stats, Community, FAQ, CTA

#### **About.jsx**
Company information page
- **Content**: Mission, vision, why choose us, statistics

#### **Experts.jsx**
Expert listing page with search and filters
- **Features**: Search, category filters, expert cards, availability status

#### **ExpertProfile.jsx**
Individual expert profile page
- **Features**: Photo, ratings, qualifications, expertise areas, reviews, booking button

#### **DiseaseUpload.jsx**
Disease detection upload page
- **Features**: Drag-drop upload, image preview, analysis simulation, results display

#### **BookingPage.jsx**
Consultation booking page
- **Features**: Date/time selection, crop type selection, confirmation

#### **Community.jsx**
Community forum page
- **Features**: Discussions, trending topics, ask expert, new discussion button

#### **Contact.jsx**
Contact information and contact form
- **Features**: Contact methods, business hours, contact form

### Authenticated Pages (Dashboards)

#### **FarmerDashboard.jsx**
Farmer's personal dashboard
- **Sections**: Stats, recent consultations, upload history, quick actions

#### **ExpertDashboard.jsx**
Expert's personal dashboard
- **Sections**: Stats, pending requests, income summary, availability toggle

### Auth Pages

#### **Login.jsx**
Login page with email/password
- **Features**: Email input, password field with show/hide, remember me, social logins

#### **Register.jsx**
Registration page with role selection
- **Features**: Role selection (farmer/expert), form validation, social signup

#### **ForgotPassword.jsx**
Password reset page
- **Features**: Email input, success confirmation, resend option

---

## 🎨 Styling System

### Global Styles (index.css)

All components inherit from global Tailwind utilities defined in `index.css`:

```css
.btn-primary    /* Primary CTA buttons */
.btn-secondary  /* Secondary action buttons */
.btn-outline    /* Outline style buttons */
.card           /* Standard card styling */
.card-glass     /* Glassmorphism card */
.gradient-text  /* Gradient text effect */
.section-title  /* Large section heading */
.section-subtitle /* Section subtitle */
```

### Color Classes

```
text-primary    /* #2E7D32 */
text-secondary  /* #66BB6A */
text-accent     /* #F9A825 */
bg-background   /* #F5F7F2 */
```

---

## 🔄 Common Patterns

### Animation Pattern
```jsx
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.05 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>
```

### Scroll-triggered Animation
```jsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
>
  Content
</motion.div>
```

### Grid Layout Pattern
```jsx
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {items.map((item, i) => (
    <Card key={i}>
      {item.content}
    </Card>
  ))}
</div>
```

---

## 🔌 Component Composition Example

```jsx
import { motion } from 'framer-motion'
import Card from './components/Card'
import SearchBar from './components/SearchBar'

export default function ExpertsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.h1
          className="section-title text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Find Experts
        </motion.h1>
        
        {/* Search */}
        <SearchBar 
          onSearch={setSearchTerm}
          className="mb-8"
        />
        
        {/* Content Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {experts.map((expert) => (
            <Card key={expert.id}>
              <h3>{expert.name}</h3>
              <p>{expert.specialization}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
```

---

## ✅ Best Practices

1. **Always wrap animations with Framer Motion**
2. **Use motion components from framer-motion**
3. **Apply viewport={{ once: true }} for scroll animations**
4. **Use card component for consistency**
5. **Maintain responsive design with Tailwind breakpoints**
6. **Follow component naming conventions**
7. **Keep components pure and reusable**
8. **Use forwardRef for ref-forwarding components**

---

## 🚀 Component Creation Template

```jsx
import { motion } from 'framer-motion'

export default function NewComponent({ prop1, prop2 }) {
  return (
    <motion.div
      className="..."
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Content */}
    </motion.div>
  )
}
```

---

## 📊 Component Tree

```
App
├── Navbar
├── Routes
│   ├── Home
│   │   ├── HeroSection
│   │   ├── FeaturesSection
│   │   ├── TimelineSection
│   │   ├── ExpertsSection
│   │   ├── DiseasesSection
│   │   ├── TestimonialsSection
│   │   ├── StatisticsSection
│   │   ├── CommunityPreview
│   │   ├── FAQSection
│   │   └── CTA
│   ├── Experts
│   │   ├── SearchBar
│   │   ├── FilterBar
│   │   └── Card(s)
│   ├── ExpertProfile
│   │   ├── Modal
│   │   └── Card(s)
│   ├── DiseaseUpload
│   │   ├── Card
│   │   └── Modal
│   ├── BookingPage
│   │   └── Card
│   ├── Dashboards
│   │   ├── Card(s)
│   │   ├── Modal
│   │   └── Notifications
│   ├── Community
│   │   ├── Card(s)
│   │   └── Pagination
│   ├── Contact
│   │   └── Card
│   ├── Login/Register/ForgotPassword
│   │   └── Card
│   └── 404 (Optional)
├── ChatWidget
├── Notifications
└── Footer
```

---

**Version**: 1.0.0
**Last Updated**: July 27, 2026
