# Personal Website

A modern personal website built with Next.js, TypeScript, and Tailwind CSS to showcase coding projects, CV, articles, short stories, and podcast.

## Features

- **Projects Section**: Showcase your coding projects with descriptions, technologies, and links
- **CV/Resume**: Professional resume with experience, education, and skills
- **Articles**: Blog-style articles with categories and reading time
- **Short Stories**: Creative writing showcase with genre filtering
- **Podcast**: Podcast episodes with audio players and platform links
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Beautiful, clean interface with smooth animations

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Customization

### Update Personal Information

1. **Navigation**: Edit `components/Navigation.tsx` to change the site name
2. **Footer**: Edit `components/Footer.tsx` to update social links
3. **Homepage**: Edit `app/page.tsx` to customize the hero section and about text
4. **CV**: Edit `app/cv/page.tsx` with your actual experience, education, and skills
5. **Projects**: Edit `app/projects/page.tsx` with your actual projects
6. **Articles**: Edit `app/articles/page.tsx` with your articles
7. **Stories**: Edit `app/stories/page.tsx` with your short stories
8. **Podcast**: Edit `app/podcast/page.tsx` with your podcast information

### Styling

The website uses Tailwind CSS. You can customize colors in `tailwind.config.js`. The primary color scheme is defined there.

## Project Structure

```
personal_website/
├── app/
│   ├── articles/       # Articles page
│   ├── cv/            # CV/Resume page
│   ├── podcast/       # Podcast page
│   ├── projects/      # Projects page
│   ├── stories/       # Short stories page
│   ├── layout.tsx     # Root layout
│   ├── page.tsx       # Homepage
│   └── globals.css    # Global styles
├── components/
│   ├── Footer.tsx     # Footer component
│   └── Navigation.tsx # Navigation component
└── public/            # Static assets
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React Icons**: Icon library

## License

This project is open source and available under the MIT License.
