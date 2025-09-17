# Portfolio Website

A modern, responsive portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. Features smooth animations, a dark theme, and showcases your projects and skills beautifully.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Optimized for all device sizes
- **Performance**: Built with Next.js 14 for optimal performance
- **TypeScript**: Type-safe development
- **Animations**: Smooth scroll animations and hover effects
- **Contact Form**: Functional contact form with validation
- **SEO Optimized**: Meta tags and semantic HTML

## 🛠️ Technologies Used

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: CSS Animations & Transitions

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Personal Information
Update the following files with your information:

1. **src/app/layout.tsx** - Update metadata (title, description)
2. **src/components/Hero.tsx** - Update name, title, and social links
3. **src/components/About.tsx** - Update about section content
4. **src/components/Projects.tsx** - Add your projects
5. **src/components/Contact.tsx** - Update contact information

### Colors & Styling
The project uses Tailwind CSS. Main color scheme uses purple and pink gradients. You can customize colors in:
- **tailwind.config.js** - Add custom colors
- Component files - Update gradient and color classes

### Adding Projects
In **src/components/Projects.tsx**, update the `projects` array:

```typescript
{
  id: 1,
  title: 'Your Project Title',
  description: 'Project description...',
  category: 'web', // 'web', 'mobile', or 'data'
  image: 'https://your-image-url.com',
  technologies: ['React', 'Node.js', 'MongoDB'],
  githubUrl: 'https://github.com/username/repo',
  liveUrl: 'https://your-live-site.com',
  featured: true // or false
}
```

### Updating Skills
In **src/components/Skills.tsx**, modify the `skillCategories` array:

```typescript
{
  title: 'Frontend',
  skills: [
    { 
      name: 'React/Next.js', 
      level: 95, 
      color: 'from-blue-500 to-cyan-500' 
    },
    // Add more skills...
  ]
}
```

## 📝 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `out` folder to Netlify
3. Configure custom domain if needed

### Deploy to GitHub Pages
1. Add to `next.config.js`:
   ```javascript
   const nextConfig = {
     output: 'export',
     trailingSlash: true,
     images: {
       unoptimized: true
     }
   }
   ```
2. Build: `npm run build`
3. Deploy the `out` folder to GitHub Pages

## 🔧 Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
# Contact Form (if using a service like Formspree)
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=your-endpoint-here

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Images from [Unsplash](https://unsplash.com)
- Icons from [Lucide React](https://lucide.dev)
- Inspiration from various portfolio designs

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to reach out:

- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

⭐ Don't forget to star this repository if you found it helpful!