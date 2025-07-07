# Immediate Security Fixes Required

## 1. Update Dependencies (Run immediately)

```bash
# Fix security vulnerabilities
npm audit fix

# Update browserslist
npx update-browserslist-db@latest

# Update all dependencies to latest secure versions
npm update
```

## 2. Add Environment Variables

Create `.env` file:
```env
VITE_API_URL=https://api.nextco.in
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_SENTRY_DSN=your_sentry_dsn
VITE_ANALYTICS_ID=your_analytics_id
```

## 3. Add Security Headers

Create `public/_headers` file for Netlify or configure in your hosting:
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://api.nextco.in;
```

## 4. Input Validation Schema

```typescript
// src/lib/validation.ts
import { z } from 'zod';

export const emailSchema = z.string().email('Invalid email address');
export const phoneSchema = z.string().regex(/^[+]?[1-9][\d]{0,15}$/, 'Invalid phone number');
export const nameSchema = z.string().min(2, 'Name must be at least 2 characters');

export const registrationSchema = z.object({
  fullName: nameSchema,
  email: emailSchema,
  contactNumber: phoneSchema,
});
```

## 5. Rate Limiting (Backend Required)

```typescript
// Example for Express.js backend
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP'
});

app.use('/api/', limiter);
```

## 6. Authentication Implementation

```typescript
// src/lib/auth.ts
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'cofounder' | 'startup';
}

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    // Implement secure login
  },
  logout: async (): Promise<void> => {
    // Implement logout
  },
  getCurrentUser: (): User | null => {
    // Get current user from secure storage
  }
};
```

## Priority: CRITICAL - Implement before any production deployment