# Developer Portfolio Builder

A modern React application that lets developers create a professional portfolio website in minutes — just fill out a form and watch your portfolio come to life in real time.

---

## Overview

Developer Portfolio Builder is a fully client-side React app that generates a beautiful, responsive portfolio website from a simple form. No backend required. Your data is saved automatically in local storage, and you can export your portfolio as a standalone HTML file or a PDF with one click.

---

## Key Features

- **Live Preview** — See your portfolio update in real time as you type
- **3 Templates** — Minimal, Dark Pro, and Modern Cards layouts
- **Dark / Light Mode** — Toggle with a single click
- **Profile Image Upload** — Upload and preview your photo instantly
- **Skills Manager** — Add skills grouped by category (Frontend, Backend, DevOps, etc.)
- **Projects Section** — Add multiple projects with title, description, live demo link, GitHub link, and tags
- **Education Section** — Add degrees, institutions, and years
- **Local Storage Persistence** — Data survives page refreshes automatically
- **Export as HTML** — Download a single self-contained HTML file ready to deploy
- **Export as PDF** — Generate a print-ready PDF from the live preview
- **Fully Responsive** — Works on mobile, tablet, and desktop

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| html2canvas | Capture DOM for PDF |
| jsPDF | Generate PDF from canvas |
| React Context API | Global state management |
| localStorage | Client-side data persistence |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
git clone https://github.com/your-username/developer-portfolio-builder.git
cd developer-portfolio-builder
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── form/
│   │   ├── UserInfoForm.jsx      # Personal info + image upload
│   │   ├── SkillsSection.jsx     # Skills with categories
│   │   ├── ProjectsSection.jsx   # Projects CRUD
│   │   └── EducationSection.jsx  # Education CRUD
│   ├── preview/
│   │   ├── MinimalTemplate.jsx   # Clean minimal layout
│   │   ├── DarkTemplate.jsx      # Dark pro layout
│   │   └── ModernTemplate.jsx    # Card-based layout
│   ├── Navbar.jsx                # Top nav with dark mode toggle
│   ├── TemplateSelector.jsx      # Template switcher
│   ├── FormPanel.jsx             # Left panel with all form sections
│   ├── PortfolioPreview.jsx      # Right panel live preview
│   └── DownloadButton.jsx        # HTML + PDF export
├── context/
│   └── PortfolioContext.jsx      # Global state + localStorage
├── App.jsx
├── main.jsx
└── index.css
```

---

## Usage

1. Fill in your personal information in the form on the left
2. Add your skills, projects, and education using the tabbed sections
3. Watch the live preview update on the right in real time
4. Switch between templates using the Template Selector
5. Toggle dark/light mode using the button in the navbar
6. Click "Download Portfolio" to export as HTML or PDF

---

## Screenshots

> Add screenshots here after running the app locally.

| Form + Live Preview | Dark Template | Modern Cards Template |
|---|---|---|
| *(screenshot)* | *(screenshot)* | *(screenshot)* |

---

## License

MIT
