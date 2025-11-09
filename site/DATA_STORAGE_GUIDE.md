# Data Storage Guide

## 📁 Storage Location

All data is stored in **JSON files** in the `/data` directory:

```
MannMitra/site/data/
├── users.json          ✅ User accounts (email, password, etc.)
├── journals.json       📝 Journal entries
├── moods.json          😊 Mood tracking logs
├── bookings.json       📅 Counseling session bookings
├── chat-messages.json  💬 AI chat history
├── products.json       🛍️ Merchandise products (✅ SEEDED)
├── orders.json         📦 Product orders
├── progress.json       📈 Activity tracking
└── rewards.json        🎁 Reward points
```

## 📍 Exact Path

**Full Path:** `C:\Users\Lenovo\Projects\MannMitra\site\data\`

## 📊 Current Data Status

### ✅ Files That Exist:
- **products.json** - 12 products seeded and ready

### 📝 Files Created Automatically:
When you use the app, these files will be created automatically:
- **journals.json** - When you save your first journal entry
- **moods.json** - When you track your first mood
- **bookings.json** - When you book your first session
- **orders.json** - When you place your first order
- **progress.json** - When you perform any activity
- **rewards.json** - When you earn your first reward points

## 🔍 How to View Your Data

### Option 1: File Explorer
1. Navigate to: `C:\Users\Lenovo\Projects\MannMitra\site\data\`
2. Open any `.json` file with a text editor (Notepad, VS Code, etc.)

### Option 2: VS Code
1. In VS Code, expand the `MannMitra/site/data` folder
2. Click on any `.json` file to view

### Option 3: Command Line
```bash
cd MannMitra/site/data
type products.json
```

## 📝 Example Data Structures

### Journal Entry (journals.json)
```json
{
  "id": "uuid-here",
  "userId": "user@example.com",
  "title": "November 9, 2025",
  "content": "Today was a great day...",
  "mood": 8,
  "tags": ["happy", "productive"],
  "createdAt": "2025-11-09T18:00:00.000Z",
  "updatedAt": "2025-11-09T18:00:00.000Z"
}
```

### Mood Entry (moods.json)
```json
{
  "id": "uuid-here",
  "userId": "user@example.com",
  "mood": 4,
  "note": "Feeling okay today",
  "activities": ["exercise", "meditation"],
  "createdAt": "2025-11-09T18:00:00.000Z"
}
```

### Product (products.json) - Already Seeded!
```json
{
  "id": "f5e58438-f4ff-41c5-abcc-106a2c3fb2f2",
  "name": "Builder Tee",
  "description": "Organic cotton · Screen-printed design",
  "price": 267,
  "rewardPoints": 2900,
  "imageUrl": "https://images.unsplash.com/...",
  "category": "apparel",
  "stock": 50,
  "createdAt": "2025-11-09T18:04:00.847Z"
}
```

### Reward Points (rewards.json)
```json
{
  "id": "uuid-here",
  "userId": "user@example.com",
  "points": 10,
  "reason": "Journal entry created",
  "createdAt": "2025-11-09T18:00:00.000Z"
}
```

### Order (orders.json)
```json
{
  "id": "uuid-here",
  "userId": "user@example.com",
  "products": [
    {
      "productId": "product-uuid",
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
  "createdAt": "2025-11-09T18:00:00.000Z",
  "updatedAt": "2025-11-09T18:00:00.000Z"
}
```

## 🔄 How Data is Saved

### When you create a journal entry:
```
1. You write in /journal page
2. Click "Save"
3. Frontend sends POST to /api/journal
4. Backend saves to data/journals.json
5. Backend also saves to:
   - data/progress.json (activity tracking)
   - data/rewards.json (+10 points)
```

### When you track mood:
```
1. You select mood emoji
2. Frontend sends POST to /api/mood
3. Backend saves to data/moods.json
4. Backend also saves to:
   - data/progress.json (activity tracking)
   - data/rewards.json (+5 points)
```

## 🔒 Data Security

### Current Setup:
- ✅ Files stored locally on your machine
- ✅ User-specific data (filtered by email)
- ✅ Session-based authentication
- ✅ No data shared between users

### File Permissions:
- Files are created with default user permissions
- Only accessible by your Windows user account
- Not exposed to the internet

## 📊 Viewing Your Stats

### To see your data in action:

1. **Create a journal entry** → Check `data/journals.json`
2. **Track your mood** → Check `data/moods.json`
3. **View dashboard** → Data fetched from these files
4. **Browse merchandise** → Data from `data/products.json`

## 🛠️ Database Management

### View All Data:
```bash
cd MannMitra/site/data
dir
```

### Backup Your Data:
```bash
# Copy entire data folder
xcopy data data_backup /E /I
```

### Reset Data (if needed):
```bash
# Delete all JSON files except products.json
cd MannMitra/site/data
del journals.json moods.json bookings.json orders.json progress.json rewards.json
```

### Re-seed Products:
```bash
cd MannMitra/site
npm run seed:products
```

## 🚀 Future Migration

This JSON file storage is perfect for development and can easily be migrated to:
- **PostgreSQL** - For production scale
- **MongoDB** - For document-based storage
- **Firebase** - For real-time sync
- **Supabase** - For serverless database

The database layer (`lib/database.ts`) is designed to make migration easy - just swap the read/write functions!

## 📈 Data Growth

### Estimated File Sizes:
- **journals.json**: ~1KB per entry (100 entries = ~100KB)
- **moods.json**: ~200 bytes per entry (100 entries = ~20KB)
- **products.json**: ~500 bytes per product (12 products = ~6KB)
- **orders.json**: ~1KB per order (10 orders = ~10KB)

### Performance:
- JSON files work great for up to ~10,000 records
- For larger scale, migrate to a proper database

## 🔍 Troubleshooting

### If data isn't saving:
1. Check if `data/` folder exists
2. Check file permissions
3. Check browser console for API errors
4. Check server logs for errors

### If files are corrupted:
1. Delete the corrupted file
2. It will be recreated automatically
3. Previous data will be lost (backup first!)

### If you want to start fresh:
```bash
# Delete all data files
cd MannMitra/site/data
del *.json

# Re-seed products
cd ..
npm run seed:products
```

---

## 📍 Quick Reference

**Data Location:** `C:\Users\Lenovo\Projects\MannMitra\site\data\`

**View in VS Code:** Expand `MannMitra/site/data` folder

**View in Explorer:** Navigate to the path above

**Backup Command:** `xcopy data data_backup /E /I`

**Reset Command:** Delete JSON files and re-seed products

---

**Your data is safe, local, and under your control!** 🔒
