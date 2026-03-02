# Slide Builder - React App

A modern, feature-rich slide presentation builder built with React, Vite, and Tailwind CSS.

## Features

- 🎨 **Multiple Slide Layouts**: Support for title, single column, and two-column layouts
- ✏️ **Live Editing**: Edit slides in real-time with instant preview
- 📋 **Slide Management**: Add, delete, duplicate, and reorder slides
- 🎯 **Responsive Design**: Beautiful, mobile-friendly interface
- ⚡ **Fast Development**: Built with Vite for instant HMR
- 🎭 **Modern Styling**: Tailwind CSS with custom color theme

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
src/
├── components/
│   ├── SlideEditor.jsx      # Edit slide content and properties
│   ├── SlidePreview.jsx     # Live preview of slides
│   └── SlidesList.jsx       # Thumbnail list of all slides
├── data/
│   └── defaultSlides.js     # Sample slide data
├── App.jsx                  # Main application component
├── main.jsx                 # Entry point
└── index.css                # Global styles with Tailwind

```

## Usage

### Creating Slides

1. Click the **Add** button in the slides panel to create new slides
2. Select a layout (Title, Single Column, or Two Column)
3. Edit the slide properties in the editor panel
4. See the result in the preview panel in real-time

### Editing Slides

- **Title**: Main heading for the slide
- **Subtitle**: Secondary heading (optional)
- **Description**: Full text description
- **Content**: Bullet points or paragraphs
- **Page Tag**: Footer text (e.g., "Slide 1")
- **Layout**: Choose between title, content, and section layouts

### Slide Management

- **Select**: Click a slide to view and edit it
- **Delete**: Remove a slide (greyed out when only one slide remains)
- **Duplicate**: Create a copy of the current slide
- **Move**: Use arrow buttons to reorder slides

## Customization

### Colors

Edit the color theme in `tailwind.config.js`:

```javascript
colors: {
  primary: '#9e13c0',
  'primary-light': '#f5e6f8',
}
```

### Fonts

Google Fonts are configured in `src/index.css`:
- **Plus Jakarta Sans** - Body text
- **JetBrains Mono** - Code/monospace

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## Dependencies

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## License

MIT

## Credits

Converted from an original HTML presentation to a modern React app.
# slide-master-lol
