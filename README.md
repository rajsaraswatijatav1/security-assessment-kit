# Security Assessment Kit Portfolio

A professional HTML-based portfolio website for showcasing cybersecurity tools, services, and expertise.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Overview

This portfolio website is designed for security professionals and organizations to showcase their cybersecurity capabilities, tools, and services. Built with modern web technologies, it features a dark theme with cybersecurity-inspired aesthetics.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Dark Theme**: Professional dark color scheme with accent colors perfect for security-focused branding
- **Animated Elements**: Smooth animations including:
  - Typing terminal effect
  - Skill progress bars
  - Counter animations
  - Scroll reveal effects
- **Interactive Components**:
  - Mobile-friendly navigation
  - Tool filtering system
  - Contact form with validation
  - Smooth scrolling
- **SEO Optimized**: Includes meta tags for better search engine visibility

## Project Structure

```
security-assessment-kit/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All CSS styles
├── js/
│   └── main.js         # JavaScript functionality
├── tutorials/          # Educational content
│   └── termux-beginners-guide.md
└── README.md           # Documentation
```

## Tutorials

### Mobile Security & Development

| Tutorial | Description | Level |
|----------|-------------|-------|
| [Termux Beginner's Guide](tutorials/termux-beginners-guide.md) | Complete guide to setting up Termux on Android for development and security testing | Beginner |

### Topics Covered in Tutorials

- **Mobile Development Environment** - Setting up Termux on Android
- **Linux Fundamentals** - Command line basics, package management
- **Shell Customization** - Zsh, Oh My Zsh, TMUX configuration
- **Programming Setup** - Python, Node.js, C/C++ environments
- **Networking** - SSH server/client, port forwarding, tunnels
- **Automation** - Cron jobs, services, scripting

## Sections

1. **Hero Section**: Eye-catching landing area with animated terminal and call-to-action buttons
2. **About**: Company/individual overview with animated statistics
3. **Skills**: Core competencies with animated progress bars
4. **Tools**: Filterable grid of security tools and capabilities
5. **Services**: Detailed service offerings with features lists
6. **Contact**: Contact information and form for inquiries
7. **Footer**: Quick links and additional resources

## Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A web server for local development (optional)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/rajsaraswatijatav1/security-assessment-kit.git
   ```

2. Navigate to the project directory:
   ```bash
   cd security-assessment-kit
   ```

3. Open `index.html` in your browser or serve with a local web server.

### Using a Local Server

You can use any of these methods to run a local server:

**Python 3:**
```bash
python -m http.server 8000
```

**Node.js (with http-server):**
```bash
npx http-server
```

Then open `http://localhost:8000` in your browser.

## Customization

### Colors

Edit the CSS variables in `css/styles.css`:

```css
:root {
    --color-primary: #00ff88;
    --color-secondary: #6c5ce7;
    --color-bg-dark: #0a0a0f;
    /* ... more variables */
}
```

### Content

Modify the content directly in `index.html`:
- Update the hero text and descriptions
- Add or remove skill cards
- Modify tool listings
- Update service offerings
- Change contact information

### Animations

Adjust animation timing in `js/main.js`:
- Typing speed in `initTypingEffect()`
- Counter duration in `initCounterAnimation()`
- Reveal points in `initScrollAnimations()`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables, Flexbox, and Grid
- **JavaScript**: Vanilla JS for all interactive features
- **Google Fonts**: Inter and JetBrains Mono typefaces

## Performance

- No external JavaScript libraries required
- Minimal CSS with efficient selectors
- Optimized animations using CSS transforms
- Lazy loading ready for images

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## Upcoming Content

- Penetration Testing Toolkit (Nmap, Metasploit, SQLmap)
- Running Full Linux Distributions via Proot-Distro
- GUI Applications with VNC
- Web Development Stack (Nginx, PHP, MySQL)
- IoT Security and Control

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Disclaimer

This repository is intended for educational purposes only. Always ensure you have proper authorization before performing any security testing. The authors are not responsible for any misuse of the information provided.

## Acknowledgments

- Inspired by modern cybersecurity tools and interfaces
- Icons from native emoji support
- Fonts from Google Fonts

## Contact

For questions or support, please open an issue in this repository or contact through the portfolio contact form.

---

Made with security in mind
