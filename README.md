# Belajar Fundamental Front-End Web Development - Submission Proyek Kedua

This repository contains the second project submission for the "Belajar Fundamental Front-End Web Development" course on Dicoding. It implements a Notes App using modern web technologies including Web Components, Webpack, and RESTful API integration.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [API Integration](#api-integration)
- [Web Components](#web-components)
- [Styling](#styling)
- [Build Process](#build-process)
- [Code Quality](#code-quality)
- [Responsive Design](#responsive-design)
- [License](#license)

## Features

- **Notes Management**: Create, read, update, and delete notes
- **Archive System**: Archive and unarchive notes
- **Color Coding**: Assign priority colors to notes (Normal, Info, High, Medium)
- **Real-time Validation**: Form validation with instant feedback
- **Loading Indicators**: Visual feedback during API requests
- **Error Handling**: User-friendly error messages using SweetAlert2
- **Smooth Animations**: GSAP-powered transitions and effects
- **Responsive Design**: Mobile-friendly interface
- **Statistics**: Display total notes and recent notes count
- **Web Components**: Custom elements for modular architecture

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/rakasatriaefendi/Belajar-Fundamental-Front-End-Web-Development-Submission-Proyek-Kedua.git
   cd Belajar-Fundamental-Front-End-Web-Development-Submission-Proyek-Kedua/Proyek-Kedua
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Start the development server:
   ```bash
   npm run start-dev
   ```

   This will open the application in your default browser at `http://localhost:8080`.

2. For production build:
   ```bash
   npm run build
   ```

   The built files will be in the `dist/` directory.

## Project Structure

```
Belajar-Fundamental-Front-End-Web-Development-Submission-Proyek-Kedua/
├── Proyek-Kedua/
│   ├── .gitignore
│   ├── .prettierrc
│   ├── package.json
│   ├── package-lock.json
│   ├── webpack.config.js
│   ├── public/
│   │   └── index.html          # Main HTML template with Web Components
│   ├── src/
│   │   ├── index.js            # Entry point
│   │   ├── app.js              # Main application logic
│   │   ├── styles/
│   │   │   └── style.css       # Main stylesheet
│   │   └── utils/
│   │       └── api.js          # API integration functions
│   ├── node_modules/           # Dependencies (installed)
│   ├── notes-app.zip           # Submission archive
│   ├── notes-app-old.zip       # Previous submission archive
│   └── dist/                   # Build output (after npm run build)
└── README.md                   # This file
```

## Technologies Used

- **JavaScript (ES6+)**: Modern JavaScript with modules
- **Web Components**: Custom elements for component architecture
- **Webpack**: Module bundler and development server
- **CSS3**: Modern styling with CSS variables and gradients
- **HTML5**: Semantic markup with templates
- **Fetch API**: HTTP requests for API integration
- **GSAP**: Animation library for smooth transitions
- **SweetAlert2**: Beautiful alert dialogs
- **Prettier**: Code formatting

## API Integration

The application integrates with the [Dicoding Notes API V2](https://notes-api.dicoding.dev/v2) for data persistence:

- **GET /notes**: Fetch all active notes
- **GET /notes/archived**: Fetch archived notes
- **POST /notes**: Create new note
- **DELETE /notes/:id**: Delete note
- **POST /notes/:id/archive**: Archive note
- **POST /notes/:id/unarchive**: Unarchive note

All API calls include proper error handling and loading states.

## Web Components

The application uses custom Web Components for modular architecture:

- **`<app-bar>`**: Application header with title and time display
- **`<note-form>`**: Form for creating new notes with validation
- **`<note-card>`**: Individual note display with actions
- **`<note-list>`**: Grid container for notes

Each component uses Shadow DOM for style encapsulation and custom attributes for data binding.

## Styling

- **Dark Theme**: Modern dark color scheme with gradients
- **CSS Variables**: Consistent theming with custom properties
- **Responsive Grid**: Flexible layout that adapts to screen size
- **Glass Morphism**: Subtle transparency effects
- **Hover Effects**: Interactive feedback on elements
- **Mobile-First**: Responsive design with breakpoints

## Build Process

The project uses Webpack for bundling:

- **Entry Point**: `src/index.js`
- **Output**: `dist/` directory
- **Loaders**: CSS and style loaders for asset processing
- **Plugins**: HTML Webpack Plugin for template generation
- **Development Server**: Hot reload and automatic browser opening

## Code Quality

- **ESLint**: Code linting (extends Airbnb base configuration)
- **Prettier**: Automatic code formatting
- **Modular Structure**: Organized code with separation of concerns
- **Error Handling**: Comprehensive try-catch blocks and user feedback

## Responsive Design

- **Desktop**: Two-column layout with sidebar form
- **Tablet/Mobile**: Single-column layout with overlay panel
- **Touch-Friendly**: Appropriate button sizes and spacing
- **Adaptive Grid**: Notes grid that adjusts to container width

## Submission Criteria Met

This project fulfills all the required submission criteria:

- ✅ Web Components implementation
- ✅ RESTful API integration (Dicoding Notes API V2)
- ✅ Webpack configuration
- ✅ Fetch API usage
- ✅ Loading indicators
- ✅ Archive functionality (optional)
- ✅ Error feedback with SweetAlert2 (optional)
- ✅ Smooth animations with GSAP (optional)
- ✅ Prettier code formatting (optional)
- ✅ Responsive design
- ✅ Real-time form validation
- ✅ Modular code structure

## Usage

1. **Creating Notes**: Fill the form in the left panel with title, content, and optional color label
2. **Viewing Notes**: Notes appear in the main grid area, sorted by creation date
3. **Editing Notes**: Click the edit button on any note card
4. **Deleting Notes**: Click the delete button (with confirmation)
5. **Archiving Notes**: Click the archive button to move notes to archive
6. **Statistics**: View total and recent note counts in the sidebar

## Browser Support

- Modern browsers with ES6+ support
- Chrome 60+, Firefox 55+, Safari 11+, Edge 79+

## Contributing

This is a course submission project. For learning purposes only.

## License

This project is part of a learning course and is not licensed for commercial use.

## Acknowledgments

- Dicoding Academy for the comprehensive course content
- Notes API V2 for backend services
- Web Components community for modern web standards
- GSAP and SweetAlert2 libraries for enhanced UX
