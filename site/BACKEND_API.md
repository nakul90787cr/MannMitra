# MannMitra Backend API Documentation

## Overview
The MannMitra backend uses Next.js API routes with JSON file-based storage. All authenticated endpoints require a valid session.

## Authentication
All API routes (except `/api/auth/*` and `/api/products`) require authentication via NextAuth session.

## Data Storage
Data is stored in JSON files in the `/data` directory:
- `users.json` - User accounts
- `journals.json` - Journal entries
- `moods.json` - Mood tracking entries
- `bookings.json` - Counseling session bookings
- `chat-messages.json` - AI chat history
- `products.json` - Merchandise products
- `orders.json` - Product orders
- `progress.json` - User activity tracking
- `rewards.json` - Reward points

## API Endpoints

### Journal Entries

#### GET `/api/journal`
Get all journal entries for the authenticated user.

**Response:**
```json
{
  "entries": [
    {
      "id": "uuid",
      "userId": "user@example.com",
      "title": "My Day",
      "content": "Today was great...",
      "mood": 8,
      "tags": ["happy", "productive"],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### POST `/api/journal`
Create a new journal entry.

**Request Body:**
```json
{
  "title": "My Day",
  "content": "Today was great...",
  "mood": 8,
  "tags": ["happy", "productive"]
}
```

**Response:** `201 Created`
```json
{
  "entry": { /* journal entry object */ }
}
```

**Rewards:** +10 points

#### PATCH `/api/journal/[id]`
Update a journal entry.

**Request Body:**
```json
{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

#### DELETE `/api/journal/[id]`
Delete a journal entry.

**Response:**
```json
{
  "success": true
}
```

---

### Mood Tracking

#### GET `/api/mood`
Get mood entries for the authenticated user.

**Query Parameters:**
- `days` (optional): Number of days to retrieve (default: all)

**Response:**
```json
{
  "entries": [
    {
      "id": "uuid",
      "userId": "user@example.com",
      "mood": 7,
      "note": "Feeling good today",
      "activities": ["exercise", "meditation"],
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### POST `/api/mood`
Track a new mood entry.

**Request Body:**
```json
{
  "mood": 7,
  "note": "Feeling good today",
  "activities": ["exercise", "meditation"]
}
```

**Rewards:** +5 points

---

### Bookings

#### GET `/api/bookings/availability`
Get available time slots for a counselor.

**Query Parameters:**
- `counselorId`: Counselor ID (required)

**Response:**
```json
{
  "bookings": [ /* existing bookings */ ]
}
```

#### POST `/api/bookings/create`
Create a new booking.

**Request Body:**
```json
{
  "counselorId": 1,
  "startTime": "2024-01-01T10:00:00.000Z",
  "endTime": "2024-01-01T11:00:00.000Z",
  "notes": "First session"
}
```

**Response:** `201 Created`
```json
{
  "booking": {
    "id": "uuid",
    "userId": "user@example.com",
    "counselorId": 1,
    "startTime": "2024-01-01T10:00:00.000Z",
    "endTime": "2024-01-01T11:00:00.000Z",
    "status": "pending",
    "notes": "First session",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Progress Tracking

#### GET `/api/progress`
Get user activity progress.

**Query Parameters:**
- `days` (optional): Number of days to retrieve (default: 30)

**Response:**
```json
{
  "progress": [
    {
      "id": "uuid",
      "userId": "user@example.com",
      "activityType": "journal",
      "date": "2024-01-01",
      "count": 3
    }
  ],
  "summary": {
    "journal": 15,
    "mood": 20,
    "chat": 10,
    "meditation": 5,
    "happify": 8
  }
}
```

---

### Rewards

#### GET `/api/rewards`
Get user reward points and history.

**Response:**
```json
{
  "rewards": [
    {
      "id": "uuid",
      "userId": "user@example.com",
      "points": 10,
      "reason": "Journal entry created",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "totalPoints": 150
}
```

---

### Products (Merchandise)

#### GET `/api/products`
Get all available products (no authentication required).

**Response:**
```json
{
  "products": [
    {
      "id": "uuid",
      "name": "Builder Tee",
      "description": "Organic cotton · Screen-printed design",
      "price": 267,
      "rewardPoints": 2900,
      "imageUrl": "https://...",
      "category": "apparel",
      "stock": 50,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Orders

#### GET `/api/orders`
Get all orders for the authenticated user.

**Response:**
```json
{
  "orders": [
    {
      "id": "uuid",
      "userId": "user@example.com",
      "products": [
        {
          "productId": "uuid",
          "quantity": 2,
          "price": 267
        }
      ],
      "totalAmount": 534,
      "status": "pending",
      "shippingAddress": {
        "name": "John Doe",
        "phone": "+919876543210",
        "address": "123 Main St",
        "city": "Mumbai",
        "state": "Maharashtra",
        "pincode": "400001"
      },
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### POST `/api/orders`
Create a new order.

**Request Body:**
```json
{
  "products": [
    {
      "productId": "uuid",
      "quantity": 2
    }
  ],
  "shippingAddress": {
    "name": "John Doe",
    "phone": "+919876543210",
    "address": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  }
}
```

**Response:** `201 Created`
```json
{
  "order": { /* order object */ }
}
```

---

### AI Chat

#### POST `/api/ai-chat`
Send a message to the AI assistant.

**Request Body:**
```json
{
  "message": "I'm feeling anxious today"
}
```

**Response:**
```json
{
  "response": "I understand you're feeling anxious..."
}
```

**Note:** Chat history is automatically saved and tracked.

---

## Error Responses

All endpoints return errors in the following format:

```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `400` - Bad Request (invalid input)
- `401` - Unauthorized (not authenticated)
- `404` - Not Found
- `500` - Internal Server Error

---

## Activity Tracking

The following activities are automatically tracked:
- `journal` - Journal entries created
- `mood` - Mood entries logged
- `chat` - AI chat sessions
- `meditation` - Meditation sessions completed
- `happify` - Happify activities completed

---

## Reward Points System

Users earn reward points for various activities:
- Journal entry: +10 points
- Mood tracking: +5 points
- AI chat session: +5 points
- Meditation: +15 points
- Happify activity: +10 points

Points can be used for merchandise discounts (future feature).

---

## Setup Instructions

### 1. Seed Products Database
```bash
npm run seed:products
```

### 2. Data Directory
The `/data` directory is automatically created when needed. All JSON files are initialized as empty arrays on first access.

### 3. Environment Variables
Ensure `.env.local` contains:
```
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

---

## Future Enhancements

- [ ] PostgreSQL/MongoDB integration
- [ ] Real-time notifications via WebSockets
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Analytics and reporting
- [ ] File upload for journal attachments
- [ ] Video call integration for counseling
- [ ] Community forum backend
- [ ] Meditation audio streaming
