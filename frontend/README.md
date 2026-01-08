# Computer Inventory Management System - Frontend

React frontend for the Computer Inventory Management System.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

The application will start on `http://localhost:1431`

### Production Build
```bash
npm run build
```

The build files will be in the `dist/` directory.

## 📋 Features

### Core Features
- **Modern UI** with Tailwind CSS
- **Responsive Design** (desktop-first)
- **TypeScript** for type safety
- **State Management** with Zustand
- **Routing** with React Router
- **API Integration** with Axios
- **Charts** with Chart.js
- **CSV Export** functionality

### Pages
- **Dashboard** - Statistics and charts
- **Inventory** - Device management with CRUD operations
- **Categories** - Category management
- **Suppliers** - Supplier management
- **Users** - User management
- **User Details** - Click a user row to view assigned systems and manage system credentials (`/users/:id`)
- **Reports** - Reports and CSV export
- **Settings** - System configuration

### UX Components
- **Toast notifications** - success/error/info feedback
- **Confirm modal** - in-app confirmations (replaces browser confirm dialogs)

### Theming
- **Theme selector** in the sidebar
- Theme is persisted (local storage)
- Themes apply across the app via CSS variables

### Components
- **Layout** - Main application layout with sidebar navigation
- **Cards** - Statistics and data display cards
- **Tables** - Sortable, filterable data tables
- **Forms** - Add/Edit forms with validation
- **Badges** - Status indicators
- **Modals** - Device details and confirmation dialogs

## 🏗️ Architecture

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx
│   └── [Other components]
├── pages/              # Page components
│   ├── Dashboard.tsx
│   ├── Inventory.tsx
│   ├── Categories.tsx
│   ├── Suppliers.tsx
│   ├── Users.tsx
│   ├── Reports.tsx
│   └── Settings.tsx
├── services/           # API service layer
│   └── api.ts
├── store/              # State management
│   └── useDeviceStore.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   └── cn.ts
├── App.tsx
└── main.tsx
```

### Key Technologies
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Zustand** - State management
- **Axios** - HTTP client
- **Chart.js** - Data visualization
- **Lucide React** - Icons

## 🎨 UI/UX

### Design System
- **Color Scheme**: Blue and white theme
- **Typography**: Inter font family
- **Components**: Rounded cards with soft shadows
- **Layout**: Sidebar navigation with main content area
- **Responsive**: Mobile-friendly design

### Components
- **Navigation**: Sidebar with active state indicators
- **Cards**: Statistics cards with hover effects
- **Tables**: Sortable with status badges
- **Forms**: Validation and error handling
- **Badges**: Color-coded status indicators
- **Buttons**: Primary, secondary, outline variants

## 📊 Data Visualization

### Dashboard Charts
- **Device Status Distribution** - Pie chart
- **Category Breakdown** - Bar chart
- **Trend Indicators** - Percentage changes
- **Summary Cards** - Key metrics display

### Chart Configuration
```typescript
// Chart.js configuration
{
  type: 'pie' | 'bar',
  data: ChartData[],
  options: ChartOptions
}
```

## 🔧 Configuration

### Vite Configuration
```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 1431,
    proxy: {
      '/api': {
        target: 'http://localhost:9080',
        changeOrigin: true,
      },
    },
  },
})
```

### Tailwind Configuration
```javascript
// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
        },
      },
    },
  },
  plugins: [],
}
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Adaptations
- Collapsible sidebar navigation
- Stacked layouts for small screens
- Touch-friendly form controls
- Optimized table scrolling

## 🔌 API Integration

### Service Layer
```typescript
// API service configuration
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})
```

### State Management
```typescript
// Zustand store example
interface DeviceStore {
  devices: Device[]
  loading: boolean
  error: string | null
  fetchDevices: () => Promise<void>
  createDevice: (device: Partial<Device>) => Promise<Device>
  updateDevice: (id: number, device: Partial<Device>) => Promise<Device>
  deleteDevice: (id: number) => Promise<void>
}
```

## 🧪 Testing

### Running Tests
```bash
npm test
```

### Test Structure
```
src/
├── __tests__/          # Test files
├── components/         # Component tests
└── services/          # Service tests
```

### Testing Libraries
- **Vitest** - Test runner
- **React Testing Library** - Component testing
- **MSW** - API mocking

## 🚀 Deployment

### Environment Setup
Create `.env` file:
```bash
VITE_API_BASE_URL=http://localhost:9080/api
```

### Build Commands
```bash
# Development
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

### Static Hosting
The built application can be hosted on any static hosting service.

## 🔒 Security

### Best Practices
- **Environment Variables**: Use `.env` for sensitive data
- **API Communication**: HTTPS in production
- **Input Validation**: Client-side validation
- **Error Handling**: User-friendly error messages
- **CORS**: Properly configured for API access

## 📄 License

This project is licensed under the MIT License.
