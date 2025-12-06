# Auth API Key Service

A NestJS-based authentication service that provides both JWT token authentication for users and API key authentication for service-to-service communication.

## Features

- **User Authentication**: JWT-based authentication with signup and login functionality
- **API Key Management**: Generate, validate, and manage API keys for service access
- **Flexible Authentication**: Endpoints can be protected with JWT, API key, or both
- **API Documentation**: Auto-generated Swagger documentation
- **Database Integration**: PostgreSQL with Prisma ORM
- **Security**: Password hashing with bcrypt, API key hashing and validation

## Technologies Used

### Backend Framework
- **NestJS** - Progressive Node.js framework for building efficient server-side applications

### Database & ORM
- **PostgreSQL** - Primary database
- **Prisma** - Next-generation ORM for database access and schema management

### Authentication & Security
- **JWT (JSON Web Tokens)** - For user session management
- **Passport.js** - Authentication middleware for Node.js
- **bcrypt** - Password and API key hashing
- **crypto** - Cryptographic functions for API key generation

### API Documentation
- **Swagger/OpenAPI** - Automatic API documentation generation

### Validation & Serialization
- **class-validator** - Decorator-based validation
- **class-transformer** - Object transformation and serialization

### Development Tools
- **TypeScript** - Type-safe JavaScript
- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting
- **Jest** - Testing framework

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd auth-apikey-service
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Set up the database:
```bash
npx prisma migrate dev
npx prisma generate
```

## Environment Variables

Create a `.env` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/auth_apikey_db"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"

# Server
PORT=3000
```

## Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

### Testing
```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:cov

# Run e2e tests
npm run test:e2e
```

## API Documentation

Once the application is running, you can access the interactive API documentation at:
- **Swagger UI**: `http://localhost:3000/api`

## API Endpoints

### Authentication Endpoints

#### User Registration
```http
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

#### User Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### API Key Management

#### Create API Key
```http
POST /api-key
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "name": "My Service API Key",
  "description": "API key for service integration",
  "expiresAt": "2024-12-31T23:59:59.000Z"
}
```

#### Get User API Keys
```http
GET /api-key
Authorization: Bearer <jwt-token>
```

#### Revoke API Key
```http
DELETE /api-key/:id
Authorization: Bearer <jwt-token>
```

### Protected Endpoints

#### User-only Endpoint (JWT Required)
```http
GET /protected/user-only
Authorization: Bearer <jwt-token>
```

#### Service-only Endpoint (API Key Required)
```http
GET /protected/service-only
x-api-key: <api-key>
```

#### Flexible Auth Endpoint (JWT or API Key)
```http
GET /protected/both
Authorization: Bearer <jwt-token>
# OR
x-api-key: <api-key>
```

## Authentication Methods

### 1. JWT Authentication
- Used for user authentication
- Token is returned after successful login
- Include token in `Authorization: Bearer <token>` header

### 2. API Key Authentication
- Used for service-to-service authentication
- API keys can be created by authenticated users
- Include API key in `x-api-key: <key>` header or `api_key=<key>` query parameter

### 3. Combined Authentication
- The `AuthGuard` allows either JWT or API key authentication
- Useful for endpoints that should be accessible to both users and services

## Error Handling

### API Key Errors
- **Missing API Key**: Returns `401 Unauthorized` with message "API key missing"
- **Invalid API Key**: Returns `401 Unauthorized` with message "Wrong API key"

### JWT Errors
- **Missing Token**: Returns `401 Unauthorized`
- **Invalid Token**: Returns `401 Unauthorized`
- **Expired Token**: Returns `401 Unauthorized`

## API Key Expiration

- API keys can have an optional expiration date
- If no expiration is provided, keys remain valid indefinitely
- Expired keys are automatically rejected during validation
- Keys can be manually revoked before expiration

## Project Structure

```
src/
├── auth/                 # Authentication module
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   ├── auth.service.ts
│   ├── dto/              # Data transfer objects
│   ├── guards/           # JWT guard
│   └── strategies/       # JWT strategy
├── api-key/              # API key management module
│   ├── api-key.controller.ts
│   ├── api-key.module.ts
│   ├── api-key.service.ts
│   ├── dto/              # Data transfer objects
│   └── guards/           # API key guard
├── common/               # Shared utilities
│   └── guards/           # Combined auth guard
├── database/             # Database module
│   ├── database.module.ts
│   └── database.service.ts
├── protected/            # Protected routes
│   ├── protected.controller.ts
│   └── protected.module.ts
├── app.module.ts         # Root module
├── main.ts               # Application entry point
└── ...
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the UNLICENSED license.
