# Inventory API - ITAS5 Lab Exercise

A production-ready **Express.js + TypeScript** REST API for inventory management with input validation, error handling, and comprehensive middleware.

## ✅ Lab Exercise 1 & 2 Complete

This project fulfills all requirements from both lab exercises:

### **Lab Exercise 1 Requirements** ✓
- ✅ Express + TypeScript server
- ✅ Code organized with `app.ts`, `server.ts`, and routes
- ✅ Logger middleware (format: `METHOD URL - timestamp`)
- ✅ GET /api/items endpoint
- ✅ Handles 404 errors
- ✅ At least 5 initial inventory records
- ✅ Testable with Postman/browser

### **Lab Exercise 2 Requirements** ✓
- ✅ CRUD endpoints (POST, PUT, DELETE)
- ✅ Input validation using **Zod**
- ✅ Consistent JSON response format
- ✅ Proper HTTP status codes
- ✅ Complete error handling

---

## 📋 Data Model

```typescript
interface Item {
  id: number;                                    // Auto-generated
  itemName: string;                              // Min 2 chars
  category: string;                              // Min 2 chars
  quantity: number;                              // Integer ≥ 1
  condition: "good" | "needs_repair" | "for_replacement";
}
```

### Initial Data (5 Records)
```
1. Keyboard        | Peripheral  | 25 units | good
2. Mouse           | Peripheral  | 30 units | good
3. Router          | Network     | 10 units | needs_repair
4. Monitor         | Display     | 8 units  | good
5. Printer         | Peripheral  | 5 units  | for_replacement
```

---

## 📁 Project Structure

```
inventory-api/
├── src/
│   ├── app.ts                        # Express app setup
│   ├── server.ts                     # Server entry point
│   ├── data/
│   │   └── items.ts                  # In-memory item database
│   ├── middleware/
│   │   └── logger.ts                 # Request logging middleware
│   ├── routes/
│   │   └── items.routes.ts           # All CRUD endpoints (GET, POST, PUT, DELETE)
│   ├── schemas/
│   │   └── items.schema.ts           # Zod validation schemas
│   └── types/
│       └── item.type.ts              # TypeScript interfaces
├── dist/                             # Compiled JavaScript (generated)
├── test.js                           # API test script
├── Postman_Collection.json           # Ready-to-import Postman collection
├── API_DOCUMENTATION.md              # Complete API reference
├── package.json
├── tsconfig.json
└── README.md                         # This file
```

---

## 🚀 Quick Start

### 1. **Install Dependencies**
```bash
npm install
```

### 2. **Start Development Server**
```bash
npm run dev
```
Server runs on `http://localhost:3000`

### 3. **Build for Production**
```bash
npm run build
```

### 4. **Run Production Build**
```bash
npm start
```

---

## 🔌 API Endpoints

### **Read Operations**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items |
| GET | `/api/items/:id` | Get item by ID |

### **Write Operations**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/items` | Create new item |
| PUT | `/api/items/:id` | Update existing item |
| DELETE | `/api/items/:id` | Delete item |

---

## 🧪 Testing

### **Option 1: Using Test Script**
```bash
npm run dev  # In one terminal
node test.js # In another terminal
```

### **Option 2: Using Postman**
1. Open Postman
2. Click **Import**
3. Select `Postman_Collection.json`
4. Start testing all endpoints

### **Option 3: Using curl**
```bash
# Get all items
curl http://localhost:3000/api/items

# Create item
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "itemName": "USB Cable",
    "category": "Accessory",
    "quantity": 50,
    "condition": "good"
  }'

# Get item by ID
curl http://localhost:3000/api/items/1

# Update item
curl -X PUT http://localhost:3000/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{
    "itemName": "Wireless Keyboard",
    "category": "Peripheral",
    "quantity": 20,
    "condition": "good"
  }'

# Delete item
curl -X DELETE http://localhost:3000/api/items/6
```

---

## ✅ Response Format

All endpoints follow a consistent response format:

### **Success Response**
```json
{
  "success": true,
  "message": "Success message",
  "data": { /* item or items array */ }
}
```

### **Error Response**
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## 🛡️ Input Validation (Zod)

### **POST /api/items - Create**
```typescript
{
  itemName: string           // ✓ Trimmed, min 2 chars
  category: string           // ✓ Trimmed, min 2 chars
  quantity: number           // ✓ Integer, min 1
  condition: enum            // ✓ "good" | "needs_repair" | "for_replacement"
  // ✗ id must NOT be sent by client
}
```

### **PUT /api/items/:id - Update**
Same validation rules as POST. The ID is preserved from the URL.

### **Example Validation Errors**
```json
{
  "success": false,
  "message": "Item name must be at least 2 characters"
}
```

---

##  Middleware

### **Logger Middleware**
Logs all incoming requests:
```
GET /api/items - 2026-02-18T10:15:00.000Z
POST /api/items - 2026-02-18T10:15:05.123Z
PUT /api/items/1 - 2026-02-18T10:15:10.456Z
DELETE /api/items/1 - 2026-02-18T10:15:15.789Z
```

---

## 📊 HTTP Status Codes

| Code | Use Case |
|------|----------|
| **200** | Successful GET, PUT, DELETE |
| **201** | Successful POST (resource created) |
| **400** | Validation error (bad request) |
| **404** | Resource not found / Invalid route |

---

## 🔍 Error Handling

### **Validation Errors (400)**
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"itemName":"S","category":"Test","quantity":5,"condition":"good"}'
```
Response:
```json
{
  "success": false,
  "message": "Item name must be at least 2 characters"
}
```

### **Resource Not Found (404)**
```bash
curl http://localhost:3000/api/items/999
```
Response:
```json
{
  "success": false,
  "message": "Item not found"
}
```

### **Invalid Route (404)**
```bash
curl http://localhost:3000/api/invalid
```
Response:
```json
{
  "success": false,
  "message": "Route not found"
}
```

---

## 📦 Dependencies

### **Production**
- `express` (v5.2.1) - Web framework
- `zod` (v4.3.6) - Schema validation

### **Development**
- `typescript` - TypeScript compiler
- `ts-node-dev` - TypeScript development server
- `@types/express` - Express type definitions
- `@types/node` - Node.js type definitions

---

## 🎯 Features Implemented

✅ **Type Safety**
- Full TypeScript coverage
- Strict mode enabled
- Type definitions for all modules

✅ **Validation & Sanitization**
- Zod schema validation
- Auto-trimming of strings
- Type coercion and enforcement
- Clear error messages

✅ **Error Handling**
- Try-catch around validation
- Consistent error responses
- Proper HTTP status codes
- 404 handling for missing resources

✅ **Code Organization**
- Separation of concerns
- Clear folder structure
- Reusable middleware
- Centralized schemas

✅ **Request Logging**
- All requests logged with timestamp
- Format: `METHOD URL - ISO_TIMESTAMP`

✅ **In-Memory Database**
- Array-based storage
- Auto-incrementing IDs
- Pre-populated with 5 items

---

## 🧠 Key Implementation Details

### **Auto-Generated IDs**
```typescript
const newItem = {
  id: items.length ? items[items.length - 1].id + 1 : 1,
  ...validatedData
};
```

### **Zod Strict Mode**
Prevents clients from sending unwanted fields (like `id` on POST):
```typescript
createItemSchema.strict()
```

### **Consistent Response Format**
```typescript
const successResponse = (data, message = "Success") => ({
  success: true,
  message,
  data
});

const errorResponse = (message) => ({
  success: false,
  message
});
```

---

## 📝 Complete API Documentation

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for detailed endpoint descriptions with:
- Request/response examples
- cURL commands
- Status codes
- Error scenarios
- Validation rules

---

## 🎓 Lab Exercise Checklist

### **Lab 1: Basic Setup**
- ✅ Express + TypeScript server
- ✅ app.ts and server.ts organization
- ✅ Logger middleware
- ✅ GET /api/items endpoint
- ✅ 5 initial inventory items
- ✅ 404 handling
- ✅ Testable with Postman/browser

### **Lab 2: CRUD & Validation**
- ✅ POST endpoint (create)
- ✅ PUT endpoint (update)
- ✅ DELETE endpoint (remove)
- ✅ Zod input validation
- ✅ Schema with trimmed strings
- ✅ Min length validation (2 chars)
- ✅ Integer quantity validation (≥ 1)
- ✅ Condition enum validation
- ✅ Prevent client-sent ID
- ✅ Consistent response format
- ✅ Proper HTTP status codes
- ✅ Complete error handling

---

## 🤝 Support

For issues or questions:
1. Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
2. Review test cases in [test.js](test.js)
3. Import Postman collection for examples
4. Check TypeScript types in `src/types/`

---

## 📄 License

ISC

---

**Created:** February 2026  
**Technologies:** Express.js, TypeScript, Zod, Node.js
