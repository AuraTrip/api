# AuraTravel API

Backend service for the AuraTravel platform. Handles user authentication, booking management, search operations, and integrations with external travel APIs.

## Overview

The AuraTravel API is a Node.js/Express-based REST API that serves as the core business logic layer for the travel platform. It manages flights, hotels, bookings, user accounts, and communication with the AI chat service.

## Features

- ✅ User authentication and authorization
- ✅ Flight and hotel search
- ✅ Booking management
- ✅ Payment processing
- ✅ User profile management
- ✅ Integration with AI chat service
- ✅ Third-party travel API integrations (Amadeus, Skyscanner, etc.)
- ✅ Real-time booking updates
- ✅ Email notifications

## Project Structure

```
src/
├── controllers/          # Request handlers
├── services/           # Business logic
├── models/             # Data models
├── routes/             # API endpoints
├── middleware/         # Custom middleware
├── config/             # Configuration files
├── utils/              # Utility functions
├── types/              # TypeScript types
└── app.ts             # Express app setup
```

## Prerequisites

- Node.js (v16+)
- PostgreSQL (v12+)
- Redis (for caching)
- npm or yarn

## Installation

1. Clone the repository
```bash
git clone https://github.com/AuraTravel/api.git
cd api
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Run database migrations
```bash
npm run migrate
```

5. Seed initial data (optional)
```bash
npm run seed
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=aura_travel
DB_USER=postgres
DB_PASSWORD=password

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Authentication
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRY=7d

# External APIs
AMADEUS_API_KEY=your_amadeus_key
AMADEUS_API_SECRET=your_amadeus_secret

# AI Chat Service
CHAT_SERVICE_URL=http://localhost:5001

# Payment Gateway
STRIPE_SECRET_KEY=your_stripe_key
STRIPE_PUBLIC_KEY=your_stripe_public_key

# Email Service
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASSWORD=your_password
```

## Scripts

```bash
# Development
npm run dev          # Start development server with hot reload

# Production
npm run build        # Build TypeScript
npm start           # Start production server

# Database
npm run migrate     # Run migrations
npm run seed        # Seed database
npm run rollback    # Rollback migrations

# Testing
npm test            # Run tests
npm run test:watch  # Run tests in watch mode
npm run test:cov    # Generate coverage report

# Code Quality
npm run lint        # Run ESLint
npm run format      # Format code with Prettier
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh token

### Search
- `GET /api/search/flights` - Search flights
- `GET /api/search/hotels` - Search hotels
- `GET /api/search/packages` - Search travel packages

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:id` - Get booking details
- `GET /api/bookings` - List user bookings
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `GET /api/user/bookings` - Get user bookings
- `GET /api/user/favorites` - Get saved trips

### Chat
- `POST /api/chat/message` - Send message to AI chat
- `GET /api/chat/history` - Get chat history

## Database Schema

See `migrations/` folder for database schema. Key tables:

- `users` - User accounts
- `bookings` - Travel bookings
- `flights` - Flight inventory
- `hotels` - Hotel inventory
- `chat_messages` - Chat history
- `payments` - Payment records

## Development

### Running Locally

```bash
# Terminal 1: Start database
docker-compose up -d postgres redis

# Terminal 2: Start API server
npm run dev
```

### Code Style

We use ESLint and Prettier for code quality. Format before committing:

```bash
npm run format
npm run lint
```

## Testing

```bash
# Run all tests
npm test

# Run specific test file
npm test -- auth.test.ts

# Watch mode
npm run test:watch

# Coverage report
npm run test:cov
```

## Error Handling

The API follows standard HTTP status codes and returns errors in this format:

```json
{
  "success": false,
  "error": {
    "code": "INVALID_INPUT",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "issue": "Invalid email format"
      }
    ]
  }
}
```

## Deployment

### Docker

```bash
docker build -t aura-travel-api .
docker run -p 5000:5000 --env-file .env aura-travel-api
```

### Docker Compose

```bash
docker-compose up -d
```

See `ops` repository for infrastructure as code and deployment configurations.

## Performance Considerations

- Redis caching for frequently accessed data
- Database connection pooling
- Request rate limiting
- Query optimization with indexes
- Pagination for large datasets

## Security

- JWT-based authentication
- HTTPS-only in production
- Input validation and sanitization
- SQL injection prevention
- CORS configuration
- Rate limiting
- Helmet.js for security headers

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## Troubleshooting

### Database Connection Issues
```bash
# Check database is running
psql -h localhost -U postgres -d aura_travel

# Check migrations
npm run migrate:status
```

### Redis Connection Issues
```bash
# Check Redis is running
redis-cli ping
```

### API Not Starting
```bash
# Check logs
npm run dev

# Check port availability
lsof -i :5000
```

## Support

For issues, please open a GitHub issue or contact the development team.

## License

MIT

## Related Repositories

- [UI](https://github.com/AuraTravel/ui) - Frontend application
- [Chat](https://github.com/AuraTravel/chat) - AI chat service
- [Shared](https://github.com/AuraTravel/shared) - Shared utilities and types
- [Ops](https://github.com/AuraTravel/ops) - Infrastructure as Code
