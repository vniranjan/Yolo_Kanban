# Kanban Board - Frontend

A modern, interactive Kanban board application built with Next.js, React, and TypeScript. Features drag-and-drop card management across 5 fixed columns with a beautiful, responsive UI.

## Features

- 🎯 Single board with 5 fixed columns (To Do, In Progress, In Review, Testing, Done)
- 📋 Add and delete cards with title and details
- 🎨 Column renaming (double-click to edit)
- 🚀 Smooth drag-and-drop between columns (powered by dnd-kit)
- 📱 Fully responsive design (mobile, tablet, desktop)
- ♿ Accessible with ARIA labels and keyboard navigation
- 🎨 Custom color scheme with elegant UI
- 🧪 Comprehensive testing (unit + integration)

## Tech Stack

- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Drag-and-Drop**: dnd-kit
- **Testing**:
  - Unit/Component: Jest + React Testing Library
  - Integration/E2E: Playwright
- **Linting**: ESLint

## Prerequisites

- Node.js 18+ or higher
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd kanban/frontend
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

The page will auto-update as you edit files (hot module reloading enabled).

## Building for Production

Build the production bundle:
```bash
npm run build
```

Start the production server:
```bash
npm run start
```

## Testing

### Unit & Component Tests
Run Jest tests:
```bash
npm test
npm run test:watch     # Watch mode
npm run test:coverage  # With coverage report
```

### Integration & E2E Tests
Run Playwright tests:
```bash
npm run test:e2e         # Headless mode
npm run test:e2e:ui      # Interactive UI mode
```

### All Tests
```bash
npm run test:all
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx            # Main board page
├── components/
│   ├── board/              # Board component
│   ├── column/             # Column component
│   ├── card/               # Card component
│   └── ui/                 # Reusable UI primitives
├── hooks/
│   └── useBoard.ts         # Board state management
├── types/
│   └── board.ts            # TypeScript types
└── data/
    └── initialBoard.ts     # Dummy board data
```

## Color Scheme

- **Accent Yellow**: `#ecad0a`
- **Blue Primary**: `#209dd7`
- **Purple Secondary**: `#753991`
- **Dark Navy**: `#032147`
- **Gray Text**: `#888888`

## Features Guide

### Adding a Card
1. Click the "Add Card" button at the bottom of any column
2. Enter a title (required) and optional details
3. Click "Submit" or press Enter

### Moving a Card
1. Drag a card to another column
2. Drop it in the target column
3. The card automatically updates

### Deleting a Card
1. Click the delete icon (X) on a card
2. Confirm the deletion in the dialog

### Renaming a Column
1. Double-click on the column header
2. Edit the name in the inline input
3. Press Enter to save or Escape to cancel

## Performance

- Optimized bundle size: < 100KB (gzipped)
- Lighthouse score: > 90
- Drag performance: 60 FPS
- Mobile-first responsive design

## Accessibility

- ✅ Semantic HTML
- ✅ ARIA labels for interactive elements
- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ WCAG AA color contrast compliance
- ✅ Screen reader friendly

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

## Contributing

Contributions welcome! Please follow the coding standards and ensure all tests pass before submitting a pull request.
