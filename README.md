# Atlas Portfolio Website

A modern, responsive portfolio website built with React, Vite, TypeScript, and Tailwind CSS.

## Features

- Modern dark theme design
- Fully responsive layout
- TypeScript for type safety
- Tailwind CSS for styling
- Vite for fast development

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx          # Navigation sidebar
│   └── MainContent.tsx      # Main content area
├── App.tsx                  # Main app component
├── main.tsx                 # App entry point
└── index.css               # Global styles and Tailwind imports
```

## Customization

- Update the profile information in `MainContent.tsx`
- Add your profile image to replace the placeholder
- Modify colors in `tailwind.config.js`
- Add additional pages/components as needed

## Technologies Used

- React 18
- Vite
- TypeScript
- Tailwind CSS
- PostCSS
- ESLint