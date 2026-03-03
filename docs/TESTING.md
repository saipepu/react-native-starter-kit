# Testing Guide

## Overview

This boilerplate uses Jest and React Native Testing Library for testing.

## Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage
```

## Test Structure

```
__tests__/
  ├── services/          # Service tests
  ├── components/        # Component tests
  └── utils/             # Test utilities
```

## Writing Tests

### Service Tests

```typescript
import { myService } from '@/base/core/services/my.service'

jest.mock('@/base/api/NetworkManager')

describe('MyService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should fetch data successfully', async () => {
    const result = await myService.getData()
    expect(result).toBeDefined()
  })
})
```

### Component Tests

```typescript
import { render, fireEvent } from '@/__tests__/utils/test-utils'
import { Button } from '@/base/ui/components/Button'

describe('Button', () => {
  it('should call onPress when pressed', () => {
    const onPress = jest.fn()
    const { getByText } = render(
      <Button title="Click me" onPress={onPress} />
    )
    
    fireEvent.press(getByText('Click me'))
    expect(onPress).toHaveBeenCalled()
  })
})
```

## Best Practices

1. **Test behavior, not implementation**
2. **Use descriptive test names**
3. **Arrange-Act-Assert pattern**
4. **Mock external dependencies**
5. **Test edge cases and errors**
6. **Keep tests isolated and independent**

## Coverage Goals

- Services: 80%+
- Components: 70%+
- Utilities: 90%+

## Continuous Integration

Add to your CI pipeline:

```yaml
- run: npm test -- --coverage --maxWorkers=2
```
