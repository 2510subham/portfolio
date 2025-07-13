# 🚀 Portfolio Website - Subham Agarwal

A modern, responsive portfolio website built with React, TypeScript, and Material-UI, showcasing my skills, projects, and professional experience.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-brightgreen)
![React](https://img.shields.io/badge/React-18+-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)
![Material-UI](https://img.shields.io/badge/Material--UI-6+-purple)
![Vite](https://img.shields.io/badge/Vite-7+-yellow)

## ✨ Features

- **Modern Design**: Clean, professional dark theme with beautiful gradients and animations
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Interactive Components**: Smooth hover effects and animations throughout
- **Fast Performance**: Built with Vite for lightning-fast development and optimized builds
- **Type Safety**: Full TypeScript implementation for robust code
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## 🎯 Sections

### 🏠 Hero Section
- Eye-catching introduction with animated text
- Professional title and key skills highlight
- Call-to-action buttons for easy navigation

### 👨‍💻 About Section
- Personal story and professional journey
- Key statistics and achievements
- Professional highlights and values

### 🛠️ Skills Section
- Technical skills with interactive progress bars
- Technology stack organized by categories
- Visual skill level indicators

### 📁 Projects Section
- Featured projects with live demos and GitHub links
- Project cards with hover effects
- Technology tags for each project

### 💼 Experience Section
- Professional timeline with work experience
- Educational background
- Interactive timeline component

### 📞 Contact Section
- Contact information cards
- Social media links with hover animations
- Clean and professional layout

## 🚀 Technologies Used

### Frontend
- **React 18+** - Modern React with hooks and functional components
- **TypeScript** - Type safety and better development experience
- **Material-UI v6** - Comprehensive component library
- **Emotion** - CSS-in-JS styling solution

### Build Tools
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting and quality assurance
- **Prettier** - Code formatting

### Deployment
- **GitHub Pages** - Static site hosting
- **GitHub Actions** - Automated deployment pipeline

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/2510subham/subhamagarwal.github.io.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the portfolio

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Type checking
npm run type-check
```

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── favicon.ico
│   └── assets/
├── src/
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   ├── theme/
│   │   └── theme.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
└── README.md
```

## 🎨 Customization

To customize this portfolio for your own use:

1. **Update Personal Information**
   - Edit content in each component file
   - Replace placeholder text with your information

2. **Update Projects**
   - Modify the projects array in `Projects.tsx`
   - Add your own project screenshots and links

3. **Update Skills**
   - Edit the skills array in `Skills.tsx`
   - Adjust skill levels and add new technologies

4. **Update Theme**
   - Modify colors in `theme/theme.ts`
   - Customize the overall look and feel

5. **Update Contact Information**
   - Edit contact details in `Contact.tsx`
   - Update social media links

## 🚀 Deployment

This portfolio is configured for deployment on GitHub Pages:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to GitHub Pages**
   - Push your changes to the main branch
   - GitHub Actions will automatically deploy the site

## 📱 Responsive Design

The portfolio is fully responsive and tested on:
- **Desktop**: 1920px and above
- **Laptop**: 1024px - 1919px
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## 🔧 Performance Optimizations

- **Code Splitting**: Automatic code splitting with Vite
- **Lazy Loading**: Components loaded on demand
- **Optimized Images**: Compressed and optimized assets
- **Minified Code**: Production builds are minified and optimized

## 🤝 Contributing

While this is a personal portfolio, suggestions and improvements are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -am 'Add some improvement'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Open a Pull Request

## 📧 Contact

**Subham Agarwal**
- Portfolio: [https://2510subham.github.io/subhamagarwal.github.io/](https://2510subham.github.io/subhamagarwal.github.io/)
- LinkedIn: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)
- GitHub: [2510subham](https://github.com/2510subham)
- Email: your.email@example.com

---

⭐ **Star this repository if you found it helpful!**

Built with ❤️ by [Subham Agarwal](https://github.com/2510subham)
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
