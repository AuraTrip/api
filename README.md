# AuraTravel API

Backend service for the AuraTravel platform - an AI-driven travel website.

## Overview

The AuraTravel API is a RESTful backend service that handles:
- User authentication and management
- Chat/conversation processing and history
- Flight search and booking operations
- Payment processing
- Integration with third-party travel APIs

## Tech Stack

- **Runtime**: Node.js (v18+)
- **Language**: TypeScript
- **Framework**: Express.js / Fastify
- **Database**: PostgreSQL
- **Authentication**: JWT / OAuth
- **AI Integration**: OpenAI / Claude API
- **Real-time Communication**: WebSocket
- **Testing**: Jest / Vitest

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

## Installation

```bash
git clone https://github.com/AuraTravel/api.git
cd api
npm install
cp .env.example .env
```

## Configuration

Create `.env`:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/auratravel
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4
CORS_ORIGIN=http://localhost:3001
```

## Development

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production
npm test             # Run tests
npm run lint         # Lint code
npm run format       # Format code
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - Logout user

### Chat
- `POST /api/chat/messages` - Send message
- `GET /api/chat/conversations/:id` - Get conversation history
- `WebSocket /ws/chat/:conversationId` - Real-time chat connection

### Flights
- `POST /api/flights/search` - Search flights
- `GET /api/flights/:id` - Get flight details
- `GET /api/flights/prices` - Get price data

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:id` - Get booking details
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Users
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/bookings` - Get user's bookings

## Docker

```bash
docker build -t auratravel-api .
docker-compose up
```

## Testing

```bash
npm test
npm test:coverage
```

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes and commit: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Open a Pull Request

## License

Copyright © 2026 AuraTravel. All rights reserved.