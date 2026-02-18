# Testing Guide - Inventory API

Complete step-by-step testing instructions for all endpoints.

## Start the Server

### Terminal 1: Run Development Server
```bash
npm run dev
```

Expected output:
```
Server running on http://localhost:3000
GET /api/items - 2026-02-18T10:15:00.000Z
```

---

## Testing Endpoints

### 1️⃣ GET /api/items - Retrieve All Items

**What it does:** Returns all 5 pre-loaded inventory items.

#### Using curl:
```bash
curl http://localhost:3000/api/items
```

#### Using PowerShell:
```powershell
$headers = @{"Content-Type"="application/json"}
Invoke-WebRequest -Uri "http://localhost:3000/api/items" -Method GET -Headers $headers -UseBasicParsing | Select-Object -ExpandProperty Content | ConvertFrom-Json
```

#### Expected Response (200 OK):
```json
{
  "success": true,
  "message": "Success",
  "data": [
    {
      "id": 1,
      "itemName": "Keyboard",
      "category": "Peripheral",
      "quantity": 25,
      "condition": "good"
    },
    {
      "id": 2,
      "itemName": "Mouse",
      "category": "Peripheral",
      "quantity": 30,
      "condition": "good"
    },
    {
      "id": 3,
      "itemName": "Router",
      "category": "Network",
      "quantity": 10,
      "condition": "needs_repair"
    },
    {
      "id": 4,
      "itemName": "Monitor",
      "category": "Display",
      "quantity": 8,
      "condition": "good"
    },
    {
      "id": 5,
      "itemName": "Printer",
      "category": "Peripheral",
      "quantity": 5,
      "condition": "for_replacement"
    }
  ]
}
```

✅ **Check**: All 5 items present, response format correct

---

### 2️⃣ GET /api/items/:id - Get Single Item

**What it does:** Returns a specific item by ID.

#### Test retrieving item #1:
```bash
curl http://localhost:3000/api/items/1
```

#### Expected Response (200 OK):
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": 1,
    "itemName": "Keyboard",
    "category": "Peripheral",
    "quantity": 25,
    "condition": "good"
  }
}
```

✅ **Check**: Correct item returned with all fields

#### Test with non-existent ID (e.g., 999):
```bash
curl http://localhost:3000/api/items/999
```

#### Expected Response (404 Not Found):
```json
{
  "success": false,
  "message": "Item not found"
}
```

✅ **Check**: 404 status code and error message

---

### 3️⃣ POST /api/items - Create New Item

**What it does:** Creates a new inventory item. Server auto-generates the ID.

#### Request Body:
```json
{
  "itemName": "USB Cable",
  "category": "Accessory",
  "quantity": 50,
  "condition": "good"
}
```

#### Using curl:
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"itemName":"USB Cable","category":"Accessory","quantity":50,"condition":"good"}'
```

#### Expected Response (201 Created):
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

✅ **Check**: 
- Status code is 201 (Created)
- ID auto-generated (6)
- All fields present

---

### 4️⃣ PUT /api/items/:id - Update Item

**What it does:** Updates an existing item. Keep the ID from endpoint, not request body.

#### Update item #6:
```bash
curl -X PUT http://localhost:3000/api/items/6 \
  -H "Content-Type: application/json" \
  -d '{"itemName":"USB Cable 3.0","category":"Accessory","quantity":45,"condition":"good"}'
```

#### Expected Response (200 OK):
```json
{
  "success": true,
  "message": "Item updated",
  "data": {
    "id": 6,
    "itemName": "USB Cable 3.0",
    "category": "Accessory",
    "quantity": 45,
    "condition": "good"
  }
}
```

✅ **Check**: 
- Status code is 200
- All fields updated correctly
- ID unchanged

---

### 5️⃣ DELETE /api/items/:id - Delete Item

**What it does:** Removes an item from inventory.

#### Delete item #6:
```bash
curl -X DELETE http://localhost:3000/api/items/6
```

#### Expected Response (200 OK):
```json
{
  "success": true,
  "message": "Item deleted",
  "data": {
    "id": 6,
    "itemName": "USB Cable 3.0",
    "category": "Accessory",
    "quantity": 45,
    "condition": "good"
  }
}
```

✅ **Check**: 
- Status code is 200
- Returns deleted item details
- Item actually removed (verify with GET /api/items)

---

## Validation Testing

### ❌ Test 1: Item Name Too Short

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"itemName":"X","category":"Accessory","quantity":50,"condition":"good"}'
```

Expected Response (400 Bad Request):
```json
{
  "success": false,
  "message": "Item name must be at least 2 characters"
}
```

✅ **Check**: Validation error caught

### ❌ Test 2: Invalid Condition Value

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"itemName":"Mouse","category":"Peripheral","quantity":20,"condition":"broken"}'
```

Expected Response (400 Bad Request):
```json
{
  "success": false,
  "message": "Invalid enum value. Expected 'good' | 'needs_repair' | 'for_replacement'"
}
```

✅ **Check**: Condition validation works

### ❌ Test 3: Quantity Must Be Integer

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"itemName":"Monitor","category":"Display","quantity":3.5,"condition":"good"}'
```

Expected Response (400 Bad Request):
```json
{
  "success": false,
  "message": "Quantity must be an integer"
}
```

✅ **Check**: Type validation works

### ❌ Test 4: Quantity Must Be >= 1

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"itemName":"Keyboard","category":"Peripheral","quantity":0,"condition":"good"}'
```

Expected Response (400 Bad Request):
```json
{
  "success": false,
  "message": "Quantity must be at least 1"
}
```

✅ **Check**: Min value validation works

### ❌ Test 5: Category Too Short

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"itemName":"Cable","category":"A","quantity":20,"condition":"good"}'
```

Expected Response (400 Bad Request):
```json
{
  "success": false,
  "message": "Category must be at least 2 characters"
}
```

✅ **Check**: Category validation works

### ❌ Test 6: No ID Allowed in POST

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"id":99,"itemName":"Cable","category":"Accessory","quantity":20,"condition":"good"}'
```

Expected Response (400 Bad Request):
```json
{
  "success": false,
  "message": "Unrecognized key(s) in object: 'id'"
}
```

✅ **Check**: Extra fields rejected (strict mode)

---

## Error Handling Testing

### ❌ Test 1: 404 - Non-existent Item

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

### ❌ Test 2: 404 - Invalid Route

```bash
curl http://localhost:3000/api/invalid-route
```

Response:
```json
{
  "success": false,
  "message": "Route not found"
}
```

### ❌ Test 3: DELETE Non-existent Item

```bash
curl -X DELETE http://localhost:3000/api/items/999
```

Response:
```json
{
  "success": false,
  "message": "Item not found"
}
```

---

## Middleware Testing

### Logger Middleware Output

Watch the terminal running `npm run dev` - you should see logs like:

```
GET /api/items - 2026-02-18T10:15:00.000Z
GET /api/items/1 - 2026-02-18T10:15:05.123Z
POST /api/items - 2026-02-18T10:15:10.456Z
PUT /api/items/6 - 2026-02-18T10:15:15.789Z
DELETE /api/items/6 - 2026-02-18T10:15:20.012Z
```

✅ **Check**: 
- All requests logged
- Correct HTTP method
- Correct URL
- ISO timestamp format

---

## Complete Test Sequence

Run these in order to test the full workflow:

```bash
# 1. Get all items (should have 5 original items)
curl http://localhost:3000/api/items

# 2. Get item #1
curl http://localhost:3000/api/items/1

# 3. Create new item
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"itemName":"New Item","category":"Category","quantity":10,"condition":"good"}'

# 4. Get all items again (should now have 6)
curl http://localhost:3000/api/items

# 5. Update the new item (#6)
curl -X PUT http://localhost:3000/api/items/6 \
  -H "Content-Type: application/json" \
  -d '{"itemName":"Updated Item","category":"Updated","quantity":15,"condition":"needs_repair"}'

# 6. Get the updated item
curl http://localhost:3000/api/items/6

# 7. Delete the item
curl -X DELETE http://localhost:3000/api/items/6

# 8. Verify deletion (try to get deleted item - should be 404)
curl http://localhost:3000/api/items/6

# 9. Get all items (should be back to 5)
curl http://localhost:3000/api/items
```

---

## Quick Check Boxes

### Endpoints ✅
- [ ] GET /api/items - Returns all items
- [ ] GET /api/items/:id - Returns single item
- [ ] GET /api/items/:id (999) - Returns 404
- [ ] POST /api/items - Creates item with auto ID
- [ ] PUT /api/items/:id - Updates item
- [ ] DELETE /api/items/:id - Deletes item

### Validation ✅
- [ ] itemName min 2 chars validated
- [ ] category min 2 chars validated
- [ ] quantity must be integer
- [ ] quantity must be >= 1
- [ ] condition must be enum value
- [ ] ID cannot be sent in POST

### Response Format ✅
- [ ] Success responses have success:true
- [ ] Error responses have success:false
- [ ] All responses have message field
- [ ] GET/POST/PUT responses have data field

### Status Codes ✅
- [ ] GET returns 200
- [ ] POST returns 201
- [ ] PUT returns 200
- [ ] DELETE returns 200
- [ ] Errors return 400 or 404

### Middleware ✅
- [ ] Logger outputs `METHOD URL - timestamp`
- [ ] Logger works for all endpoints

---

## Using Postman

1. Import `Postman_Collection.json`
2. Set base URL: `http://localhost:3000/api/items`
3. Run requests in order:
   - GET All Items
   - GET Item by ID
   - POST Create
   - PUT Update
   - DELETE Remove
4. Run validation tests
5. Check response status codes

---

## Troubleshooting

### Server won't start
- Ensure port 3000 is available
- Check for syntax errors: `npm run build`

### Validation not working
- Verify Zod is installed: `npm list zod`
- Check schema in `src/schemas/items.schema.ts`

### Middleware not logging
- Check logger middleware in `src/middleware/logger.ts`
- Verify `app.use(logger)` in `src/app.ts`

### Database issues
- In-memory array resets on server restart
- Check `src/data/items.ts` for initial data

---

**All tests passing = Lab Exercise Complete! ✅**
