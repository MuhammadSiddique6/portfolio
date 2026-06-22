# Muhammad Siddique - Premium Portfolio Website

A modern, premium personal portfolio website showcasing AI engineering, data science, and MERN stack development skills.

## 🚀 Features

- **Modern Design**: Dark futuristic theme with glassmorphism effects
- **Responsive Layout**: Fully responsive on mobile, tablet, and desktop
- **3D Animations**: Interactive 3D elements using Three.js and React Three Fiber
- **Smooth Interactions**: Framer Motion animations and transitions
- **Dark Mode**: Beautiful dark blue and black color scheme with red accents
- **SEO Optimized**: Meta tags and semantic HTML
- **Performance**: Optimized for fast loading and smooth scrolling
- **Email Integration**: Contact form with EmailJS integration
- **Custom Cursor**: Smooth custom cursor animation
- **Scroll Progress**: Visual scroll progress indicator

## 📦 Tech Stack

- **Frontend Framework**: React.js 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, @react-three/fiber, @react-three/drei
- **Routing**: React Router DOM
- **Icons**: React Icons
- **Email**: EmailJS
- **Build Tool**: Vite
- **Type Checking**: JavaScript (JSX)

## 🛠️ Installation

1. **Clone or Extract the Project**
   ```bash
   cd portfolio
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup (Optional - for email integration)**
   Create a `.env.local` file in the root directory:
   ```env
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   ```

   To set up EmailJS:
   - Visit [EmailJS](https://www.emailjs.com/)
   - Create an account and set up an email service
   - Get your Public Key, Service ID, and Template ID
   - Update the Contact.jsx file with these credentials

4. **Run Development Server**
   ```bash
   npm run dev
   ```
   The portfolio will be available at `http://localhost:3000`

## 📂 Project Structure

```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── 3D/
│   │   │   └── ThreeDScene.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── ScrollProgress.jsx
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── assets/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .github/
│   └── copilot-instructions.md
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Sections

1. **Hero Section**: Eye-catching introduction with 3D animated globe
2. **Navigation**: Sticky navbar with smooth scrolling and social links
3. **About**: Personal introduction and key stats
4. **Skills**: Categorized technical skills with icons
5. **Experience**: Timeline of work experience
6. **Projects**: Featured portfolio projects with GitHub links
7. **Certificates**: Professional certifications and achievements
8. **Contact**: Email contact form
9. **Footer**: Quick links and social connections

## 🎯 Customization

### Update Personal Information

Edit these files with your information:

1. **src/sections/Hero.jsx** - Name, title, and tagline
2. **src/sections/About.jsx** - About section content
3. **src/sections/Experience.jsx** - Work experience
4. **src/sections/Projects.jsx** - Project details
5. **src/sections/Certificates.jsx** - Certificates
6. **src/components/Navbar.jsx** - Social links

### Update Colors

Edit **tailwind.config.js** to change the color scheme:

```javascript
colors: {
  'dark-blue': '#0A192F',
  'dark-black': '#000000',
  'red-accent': '#FF3B3B',
}
```

### Add Resume

Place your resume PDF in the `public` folder and update the link in `src/sections/Hero.jsx`:

```jsx
<a href="/your-resume.pdf">Download Resume</a>
```

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## 📝 Environment Variables

For email functionality, update the Contact.jsx file with your EmailJS credentials:

```javascript
emailjs.init('YOUR_PUBLIC_KEY')

// In handleSubmit:
const result = await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  templateParams
)
```

## 🎬 Performance Optimization

- Images are optimized and lazy-loaded
- Code splitting with Vite
- Minified CSS and JavaScript
- Smooth 60fps animations
- Optimized Three.js rendering

## 🔒 Security

- Environment variables for sensitive data
- No hardcoded credentials
- CORS-friendly configuration
- Content Security Policy headers

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📄 License

This portfolio template is open source and available for personal use.

## 👤 Contact

- **Email**: muhammadsiddiquekhan5@gmail.com
- **GitHub**: [MuhammadSiddique6](https://github.com/MuhammadSiddique6)
- **LinkedIn**: [msiddique6](https://www.linkedin.com/in/msiddique6)

## 🎓 Credits

Created with passion by Muhammad Siddique using modern web technologies.

---

**Made with ❤️ using React, Three.js, Tailwind CSS, and Framer Motion**
