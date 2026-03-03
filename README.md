# React Native Expo Boilerplate

A production-ready React Native + Expo boilerplate with TypeScript, featuring a clean layered architecture, authentication, and testing setup.

## 🏗️ Architecture

This boilerplate follows a clean layered architecture:

- **Presentation Layer** (`app/`): File-based routing with Expo Router
- **Feature Layer** (`base/features/`): Feature-specific logic and modules
- **Core Layer** (`base/core/`): Shared business logic, models, providers, services
- **Infrastructure Layer** (`base/api/`): Network layer, API clients, configuration

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for detailed information.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your configuration

# Start development server
npx expo start

# Run on iOS
npx expo run:ios

# Run on Android
npx expo run:android
```

## 📦 What's Included

- ✅ **TypeScript** - Strict mode enabled
- ✅ **Expo Router** - File-based navigation
- ✅ **NativeWind** - Tailwind CSS for React Native
- ✅ **Authentication** - Complete auth flow with token management
- ✅ **Secure Storage** - expo-secure-store for sensitive data
- ✅ **Network Layer** - Automatic token refresh, error handling
- ✅ **Theme Support** - Dark/Light mode
- ✅ **Testing Setup** - Jest + React Native Testing Library
- ✅ **ESLint + Prettier** - Code quality and formatting
- ✅ **Path Aliases** - Clean imports with `@/`

## 🧪 Testing

```bash
# Run tests
npm test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage
```

See [docs/TESTING.md](docs/TESTING.md) for testing guidelines.

## 📱 Project Structure

```
├── app/                    # File-based routes
│   ├── (auth)/            # Auth screens
│   ├── (tabs)/            # Main app tabs
│   └── _layout.tsx        # Root layout
├── base/
│   ├── api/               # Network layer
│   ├── core/              # Core business logic
│   │   ├── models/        # Type definitions
│   │   ├── providers/     # Context providers
│   │   ├── services/      # Business services
│   │   └── session/       # Session management
│   ├── features/          # Feature modules
│   └── ui/                # Shared UI components
├── __tests__/             # Test files
└── docs/                  # Documentation
```

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
EXPO_PUBLIC_API_BASE_URL=https://your-api.com
```

### TypeScript Path Aliases

Import using `@/` prefix:

```typescript
import { useAuth } from '@/base/core/providers/auth.provider'
```

## 🎨 Styling

Uses NativeWind (Tailwind CSS):

```tsx
<Text className="text-lg font-bold text-blue-600">Hello</Text>
```

## 🔐 Authentication

Built-in authentication with:
- Token-based auth (access + refresh tokens)
- Automatic token refresh
- Secure token storage
- Session management
- Auth state provider

## 📝 Scripts

- `npm start` - Start Expo dev server
- `npm test` - Run tests
- `npm run lint` - Lint code
- `npm run type-check` - TypeScript check
- `npm run format` - Format code with Prettier

## 📚 Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Testing](docs/TESTING.md)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Add tests
4. Run `npm run type-check` and `npm test`
5. Submit a PR

## 📄 License

MIT
