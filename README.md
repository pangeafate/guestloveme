# Guestlove.me

Hotel online presence analysis platform powered by AI.

## Tech Stack

- **React 18.3** - UI library
- **TypeScript 5.6** - Type safety
- **Vite 5.4** - Build tool and dev server
- **Tailwind CSS 3.4** - Styling with custom neobrutalism theme
- **Framer Motion 12.0** - Animations
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server (runs on port 8080)
npm run dev
```

Visit `http://localhost:8080` to view the application.

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Linting

```bash
# Run ESLint
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── landing/        # Landing page components
│   ├── shared/         # Reusable components
│   └── ui/             # Neobrutalism UI library
├── styles/
│   └── globals.css     # Tailwind + CSS variables
├── lib/
│   └── utils.ts        # Utility functions (cn helper)
├── types/
│   └── common.types.ts # TypeScript type definitions
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## Design System

This project uses the **neobrutalism** design language. See `DESIGN_GUIDELINES.md` for complete design specifications.

Key characteristics:
- Bold 2-4px borders everywhere
- Hard 8px offset shadows (no blur)
- High contrast (black on white)
- Space Grotesk for headings, Inter for body text
- Accent colors: Yellow (#FFEB00), Pink (#FF6EC7), Blue (#00B8FF)

## Development Guidelines

- Follow `CLAUDE.md` for development practices
- Use `GL-TDD` for testing approach
- Follow `GL-RDD` for file organization
- See `CODEBASE_STRUCTURE.md` for detailed structure

## Sprint Progress

- **SP_001**: Foundation & Landing Page (In Progress)

See `PROGRESS.md` for detailed sprint tracking.

## License

Proprietary
