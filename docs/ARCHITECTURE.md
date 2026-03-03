# Architecture Documentation

## Overview

This boilerplate follows a **clean layered architecture** with clear separation of concerns:

```
┌─────────────────────────────────────┐
│     Presentation Layer (/app)       │
│  Routes, Screens, UI Components     │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Feature Layer (/base/features)    │
│  Feature-specific logic             │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│    Core Layer (/base/core)          │
│  Providers, Services, Models, Hooks │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Infrastructure (/base/api)        │
│  Network, API clients, Config       │
└─────────────────────────────────────┘
```

## Layers

### 1. Presentation Layer (`/app`)

File-based routing using Expo Router. Screens should be as thin as possible, delegating logic to services and hooks.

**Principles:**
- Screen components focus on UI rendering
- Use hooks for state management
- Call services for business logic
- Keep screens testable

### 2. Feature Layer (`/base/features`)

Feature-specific logic that doesn't belong in core. Each feature is self-contained.

**Structure:**
```
base/features/
  ├── example/
  │   ├── example.service.ts
  │   ├── example.models.ts
  │   └── example.hooks.ts
```

### 3. Core Layer (`/base/core`)

Shared business logic, domain models, and cross-cutting concerns.

**Sub-directories:**
- `models/` - TypeScript types and interfaces
- `providers/` - React Context providers
- `services/` - Business logic services
- `session/` - Session and token management
- `hooks/` - Custom React hooks
- `constants/` - App-wide constants

### 4. Infrastructure Layer (`/base/api`)

Network communication, API clients, and external integrations.

**Key files:**
- `NetworkManager.ts` - HTTP client with interceptors
- `NetworkConfig.ts` - API configuration
- `ApiStatusCodes.ts` - HTTP status constants

## Design Patterns

### Singleton Pattern

Used for stateful services and configuration:

```typescript
class MyService {
  private static instance: MyService
  
  static getInstance() {
    if (!this.instance) {
      this.instance = new MyService()
    }
    return this.instance
  }
}
```

### Provider Pattern

For app-wide state management:

```typescript
export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
```

### Service Pattern

For business logic abstraction:

```typescript
export interface IAuthService {
  login(dto: LoginRequest): Promise<User>
  logout(): Promise<void>
}
```

## Data Flow

1. **User interaction** → Screen component
2. **Screen** → Calls service method
3. **Service** → Makes API request via NetworkManager
4. **NetworkManager** → Handles token injection, refresh
5. **Response** → Processed by service
6. **Service** → Returns data to screen
7. **Screen** → Updates UI

## Best Practices

1. **Dependency Injection**: Pass dependencies to constructors
2. **Interface Segregation**: Define service interfaces
3. **Single Responsibility**: Each file has one clear purpose
4. **Type Safety**: Use TypeScript strictly
5. **Error Handling**: Always handle errors gracefully
6. **Testing**: Write tests for services and hooks
