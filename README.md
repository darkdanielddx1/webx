# MyName — Cinematic Personal Website

A stunning, cinematic personal website built with Next.js 14, TypeScript, and React Three Fiber. Features a breathtaking 3D intro animation, dark theme, and fully responsive design.

## ✨ Features

- **Cinematic 3D Intro**: Rotating wireframe globe that morphs into an iris/eye with particle effects
- **WebGL Fallbacks**: Automatic fallback to video/Lottie for non-WebGL devices
- **Dark Theme**: Beautiful dark theme with neon accents (cyan, magenta, violet)
- **Responsive Design**: Mobile-first design with hamburger navigation
- **Performance Optimized**: Code splitting, lazy loading, and performance toggles
- **Accessibility**: WCAG compliant with reduced motion support
- **Blog System**: MDX-based blog with sample content
- **Modern Stack**: Next.js 14, TypeScript, Tailwind CSS, Three.js

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd myname-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Personal Information

Edit `src/site.config.ts` to customize your personal information:

```typescript
export default {
  name: "YOUR NAME",
  title: "Short Tagline",
  description: "Personal description...",
  socials: { 
    github: "https://github.com/yourusername", 
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername"
  },
  theme: { 
    primary: "#00FFD1", 
    accent: "#7C3AED",
    secondary: "#FF2D95"
  }
}
```

### 3D Models

- Place your custom GLB files in `public/models/`
- Update the scene component to load your models
- Or let the default procedural scene run

### Styling

- Colors and design tokens: `src/styles/design-tokens.json`
- Global CSS: `src/styles/globals.css`
- Tailwind config: `tailwind.config.ts`

## 🧪 Testing

### Unit Tests
```bash
npm run test          # Run tests in watch mode
npm run test:ci       # Run tests with coverage
```

### E2E Tests
```bash
npm run e2e           # Run Playwright tests
npm run e2e:ui        # Run with UI
npm run e2e:debug     # Run in debug mode
```

### Linting & Formatting
```bash
npm run lint          # ESLint
npm run format        # Prettier
npm run type-check    # TypeScript check
```

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── page.tsx           # Home page
│   ├── blog/              # Blog pages
│   └── layout.tsx         # Root layout
├── components/             # React components
│   ├── HeroCanvas/        # 3D intro animation
│   ├── Settings/          # Performance toggles
│   └── ...                # Other components
├── styles/                 # Global styles & design tokens
├── lib/                    # Utility functions
└── site.config.ts         # Site configuration
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Manual Deployment

```bash
npm run build
npm run start
```

## 📱 Performance Features

- **WebGL Detection**: Automatic fallback for unsupported devices
- **Low Power Mode**: Performance toggle for battery optimization
- **Reduced Motion**: Respects user accessibility preferences
- **Code Splitting**: Lazy loading of heavy components
- **Image Optimization**: Next.js Image component with WebP/AVIF

## 🎭 Animation Details

### 3D Scene
- **Phase 1**: Globe appears and rotates
- **Phase 2**: Morphs into eye/iris
- **Phase 3**: Reveals site content
- **Duration**: Configurable (default: 6 seconds)

### Fallbacks
- **WebGL**: Full 3D experience
- **Video**: WebM/MP4 autoplay
- **Lottie**: JSON animation
- **CSS**: Matrix rain effect

## 🔧 Configuration Files

- `next.config.js` - Next.js configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `jest.config.js` - Jest testing configuration
- `playwright.config.ts` - E2E testing configuration
- `.github/workflows/ci.yml` - GitHub Actions CI/CD

## 📊 Lighthouse Scores

The CI pipeline automatically runs Lighthouse tests and comments on PRs with performance scores. Target scores:

- **Performance**: 70+
- **Accessibility**: 90+
- **Best Practices**: 90+
- **SEO**: 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Three.js](https://threejs.org/) - 3D graphics library
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) - React renderer for Three.js
- [GSAP](https://greensock.com/gsap/) - Animation library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework

## 📞 Support

If you have any questions or need help:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Join our community discussions

---

**Made with ❤️ using Next.js, Three.js, and Tailwind CSS**
# web
