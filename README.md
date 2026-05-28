# PulseData React Demo

A modern mobile data bundle purchasing app built with React and Vite.

## Features

- 📱 Mobile-first design with phone frame mockup
- 🎨 Beautiful gradient UI with smooth animations
- 💳 Interactive bundle purchasing flow
- 📊 Real-time data usage visualization
- ⚡ Fast and responsive with React + Vite

## Project Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── PhoneFrame.jsx   # Main phone container
│   │   ├── StatusBar.jsx    # Status bar with time
│   │   ├── AppHeader.jsx    # App header with branding
│   │   ├── Greeting.jsx     # User greeting
│   │   ├── BalanceCard.jsx  # Balance and data usage card
│   │   ├── PromoBanner.jsx  # Promotional banner
│   │   ├── QuickActions.jsx # Quick action buttons
│   │   ├── TabRow.jsx       # Tab navigation
│   │   ├── BundlesList.jsx  # Bundle cards list
│   │   ├── BottomNav.jsx    # Bottom navigation
│   │   ├── PurchaseSheet.jsx # Purchase confirmation sheet
│   │   └── SuccessOverlay.jsx # Success message overlay
│   ├── data/
│   │   └── bundles.js       # Bundle data
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # App entry point
│   └── styles.css           # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies
└── vite.config.js           # Vite configuration

```

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties and animations

## Features Breakdown

### Components

- **PhoneFrame**: Main container that manages state for purchase flow
- **StatusBar**: Displays current time and phone status icons
- **BalanceCard**: Shows airtime balance and data usage with animated ring chart
- **BundlesList**: Renders bundle cards based on selected tab (All/Daily/Weekly/Monthly)
- **PurchaseSheet**: Bottom sheet for purchase confirmation
- **SuccessOverlay**: Full-screen success message after purchase

### State Management

- Local component state using React hooks (`useState`, `useEffect`)
- Props drilling for communication between components
- Event handlers for user interactions

### Styling

- CSS custom properties for theming
- Flexbox and Grid layouts
- CSS animations and transitions
- Mobile-first responsive design

## License

MIT
# voda
