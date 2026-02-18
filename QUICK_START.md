# Quick Start Guide

Get the Inventory API running in 2 minutes.

## 1️⃣ Install & Start

```bash
npm install        # One time only
npm run dev        # Starts server on port 3000
```

## 2️⃣ Test an Endpoint

```bash
# Open new terminal and run:
curl http://localhost:3000/api/items
```

**Response:**
```json
{
  "success": true,
  "message": "Success",
  "data": [
    { "id": 1, "itemName": "Keyboard", "category": "Peripheral", "quantity": 25, "condition": "good" },
    { "id": 2, "itemName": "Mouse", "category": "Peripheral", "quantity": 30, "condition": "good" },
    ...5 items total
  ]
}
```

## 3️⃣ Create a New Item

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "itemName": "USB Cable",
    "category": "Accessory",
    "quantity": 50,
    "condition": "good"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Item created",
  "data": {
    "id": 6,
    "itemName": "USB Cable",
    "category": "Accessory",
    "quantity": 50,
    "condition": "good"
  }
}
```

## 4️⃣ All Endpoints

| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/api/items` | Get all items |
| GET | `/api/items/:id` | Get one item |
| POST | `/api/items` | Create item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |

## 5️⃣ Use Postman (Optional)

Import `Postman_Collection.json` into Postman to test all endpoints with a UI.

---

## 📖 Want More Details?

- **Full API Docs**: Read [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Testing Guide**: Read [TESTING_GUIDE.md](TESTING_GUIDE.md)
- **Project Info**: Read [README.md](README.md)
- **File Overview**: Read [PROJECT_FILES.md](PROJECT_FILES.md)

---

## ✅ Lab Requirements Met

✓ Express + TypeScript server  
✓ Logger middleware  
✓ 5 initial inventory items  
✓ CRUD endpoints (GET, POST, PUT, DELETE)  
✓ Zod validation  
✓ 404 error handling  
✓ Consistent response format  

---

**Done! API is ready to use. 🚀**
