# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
















# TechFest 2026 - React Project

A professional, visually rich, and animated event website built with React.js, Tailwind CSS, and GSAP animations.

## 📁 Project Structure

```
techfest-website/
│
├── public/
│   ├── index.html              # Main HTML template
│   ├── manifest.json            # PWA manifest
│   ├── robots.txt               # SEO robots file
│   └── favicon.ico              # (Add your favicon)
│
├── src/
│   ├── components/              # React components
│   │   ├── BackgroundBlobs.jsx  # Animated background elements
│   │   ├── HeroSection.jsx      # Hero section with CTA
│   │   ├── AboutSection.jsx     # About the event
│   │   ├── EventsSection.jsx    # Event cards
│   │   ├── ScheduleSection.jsx  # Timeline/Schedule
│   │   └── Footer.jsx           # Footer with links
│   │
│   ├── utils/                   # Utility functions
│   │   └── animations.js        # Animation helpers
│   │
│   ├── styles/                  # (Optional) Additional styles
│   │
│   ├── assets/                  # (Optional) Images, icons
│   │
│   ├── App.js                   # Main App component
│   ├── App.css                  # App styles
│   ├── index.js                 # Entry point
│   ├── index.css                # Global styles + Tailwind
│   └── reportWebVitals.js       # Performance monitoring
│
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to project directory:**
```bash
cd techfest-website
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm start
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 📦 Dependencies

### Core Dependencies
- **react** (^18.2.0) - UI library
- **react-dom** (^18.2.0) - React DOM renderer
- **react-scripts** (5.0.1) - Build tooling
- **gsap** (^3.12.5) - Animation library
- **lucide-react** (^0.300.0) - Icon library
- **web-vitals** (^2.1.4) - Performance metrics

### Dev Dependencies
- **tailwindcss** (^3.4.0) - Utility-first CSS
- **autoprefixer** (^10.4.16) - CSS vendor prefixing
- **postcss** (^8.4.32) - CSS processing

## 🎨 Component Breakdown

### 1. **BackgroundBlobs.jsx**
Animated gradient blobs that create the futuristic background effect.

### 2. **HeroSection.jsx**
- Main landing section
- Event title and tagline
- Call-to-action buttons (Register/Explore)
- Date, location, and participant info
- Scroll indicator animation

### 3. **AboutSection.jsx**
- Event description
- Statistics (Prize Pool, Speakers)
- Feature cards (Hackathons, Workshops, Pitches, Networking)
- Scroll-triggered animations

### 4. **EventsSection.jsx**
- Four main event cards:
  - AI & ML Workshop
  - Hackathon 2026
  - Startup Pitch
  - Tech Talks
- Hover effects and animations
- Icon rotations on hover

### 5. **ScheduleSection.jsx**
- 2-day event timeline
- Alternating left-right layout
- Animated timeline dots
- Schedule items with day, time, and event name

### 6. **Footer.jsx**
- Social media links
- Quick navigation links
- Contact information
- Copyright notice

## 🎯 Key Features

### Animations
- ✅ On-page-load fade-in animations
- ✅ Scroll-triggered reveals (Intersection Observer)
- ✅ Hover effects on cards and buttons
- ✅ Animated gradient backgrounds
- ✅ Icon rotations and transforms
- ✅ Smooth transitions throughout

### Responsive Design
- ✅ Mobile-first approach
- ✅ Breakpoints: sm (640px), md (768px), lg (1024px)
- ✅ Flexible grid layouts
- ✅ Responsive typography

### Performance
- ✅ Lazy loading of components
- ✅ Optimized animations (CSS transforms)
- ✅ Efficient scroll listeners
- ✅ Code splitting ready

## 🛠️ Customization Guide

### Changing Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
theme: {
  extend: {
    colors: {
      'custom-purple': '#your-color',
      // Add more colors
    }
  }
}
```

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add to `src/App.js`
3. Use scroll animations from `src/utils/animations.js`

Example:
```jsx
import YourSection from './components/YourSection';

function App() {
  return (
    <div>
      {/* Other sections */}
      <YourSection />
    </div>
  );
}
```

### Modifying Event Data

Edit the `events` array in `EventsSection.jsx`:

```javascript
const events = [
  {
    title: "Your Event",
    description: "Event description",
    icon: <YourIcon className="w-8 h-8" />,
    color: "from-color-500 to-color-600"
  },
  // Add more events
];
```

### Updating Schedule

Modify the `schedule` array in `ScheduleSection.jsx`:

```javascript
const schedule = [
  { 
    time: "09:00 AM", 
    event: "Your Event", 
    day: "Day 1" 
  },
  // Add more schedule items
];
```

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (limited support)

## 🎨 Design System

### Colors
- **Primary**: Purple gradient (`#a855f7` → `#9333ea`)
- **Secondary**: Pink gradient (`#ec4899` → `#db2777`)
- **Accent**: Cyan gradient (`#06b6d4` → `#0891b2`)
- **Background**: Dark (`#0f0f23` → `#1a1a2e`)

### Typography
- **Headings**: System fonts stack
- **Body**: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'

### Spacing
- Standard Tailwind spacing scale (4px base unit)
- Section padding: `py-20` (80px)
- Container max-width: `max-w-6xl` or `max-w-7xl`

## 🚀 Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `build/` folder to Netlify

### GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/techfest-website",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. Deploy:
```bash
npm run deploy
```

## 🐛 Troubleshooting

### Issue: Animations not working
**Solution**: Make sure Intersection Observer is supported. Add polyfill if needed.

### Issue: Tailwind classes not applying
**Solution**: Check that `tailwind.config.js` content paths are correct.

### Issue: Build errors
**Solution**: Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📝 Development Tips

### Hot Reload
Changes to components will hot-reload automatically during development.

### Adding Icons
Use lucide-react for consistent icons:
```jsx
import { IconName } from 'lucide-react';
<IconName className="w-6 h-6" />
```

### Performance Optimization
- Use React.memo() for expensive components
- Lazy load routes with React.lazy()
- Optimize images before adding to assets

## 📄 License

MIT License - Free to use and modify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

For issues or questions:
- Open a GitHub issue
- Email: info@techfest2026.com

## 🎉 Acknowledgments

Built with:
- React.js
- Tailwind CSS
- GSAP
- Lucide React Icons

---

**Happy Coding! 🚀**

Made with ❤️ for TechFest 2026