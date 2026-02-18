# Project Files Overview - Inventory API

Complete list of all files in the project with descriptions.

## 📂 Source Code Files (`src/`)

### `src/app.ts`
**Purpose:** Express application setup and configuration
**Key Responsibilities:**
- Initialize Express app
- Configure middleware (JSON parser, logger)
- Mount routes at `/api/items`
- Handle 404 errors for invalid routes
- Export app as default

**Status:** ✅ Complete

---

### `src/server.ts`
**Purpose:** Server entry point
**Key Responsibilities:**
- Import the Express app
- Start HTTP server on port 3000
- Log server startup message
- Keep the server running

**Status:** ✅ Complete

---

### `src/data/items.ts`
**Purpose:** In-memory inventory database
**Key Responsibilities:**
- Store array of inventory items
- Initialize 5 pre-loaded items
- Export items for route access
- Provide mutable array for CRUD operations

**Status:** ✅ Complete with 5 items:
- Keyboard (Peripheral, 25 units, good)
- Mouse (Peripheral, 30 units, good)
- Router (Network, 10 units, needs_repair)
- Monitor (Display, 8 units, good)
- Printer (Peripheral, 5 units, for_replacement)

---

### `src/middleware/logger.ts`
**Purpose:** Request logging middleware
**Key Responsibilities:**
- Log all incoming HTTP requests
- Format: `METHOD URL - ISO_TIMESTAMP`
- Call next() to continue request pipeline
- Display in console

**Status:** ✅ Complete
**Example Output:**
```
GET /api/items - 2026-02-18T10:15:00.000Z
POST /api/items - 2026-02-18T10:15:05.123Z
```

---

### `src/routes/items.routes.ts`
**Purpose:** All API endpoint implementations
**Key Responsibilities:**
- GET /api/items - Retrieve all items
- GET /api/items/:id - Get single item
- POST /api/items - Create new item
- PUT /api/items/:id - Update item
- DELETE /api/items/:id - Delete item
- Validate input using Zod schemas
- Return consistent response format
- Handle errors with proper status codes

**Status:** ✅ Complete
**Endpoints Count:** 5 (GET all, GET one, POST, PUT, DELETE)

---

### `src/schemas/items.schema.ts`
**Purpose:** Zod validation schemas
**Key Responsibilities:**
- Define conditionEnum with allowed values
- Define createItemSchema for POST requests
- Define updateItemSchema for PUT requests
- Enforce trimming of strings
- Validate min lengths (2 chars)
- Validate quantity >= 1
- Use .strict() to prevent extra fields
- Provide clear validation messages

**Status:** ✅ Complete
**Validation Rules:**
- `itemName`: string, trimmed, min 2 chars
- `category`: string, trimmed, min 2 chars
- `quantity`: integer, min 1
- `condition`: "good" | "needs_repair" | "for_replacement"

---

### `src/types/item.type.ts`
**Purpose:** TypeScript type definitions
**Key Responsibilities:**
- Define ItemCondition type union
- Define Item interface
- Export for use across application

**Status:** ✅ Complete

---

## 📚 Documentation Files

### `README.md`
**Purpose:** Main project documentation
**Contains:**
- Project overview
- Lab Exercise checklist (1 & 2)
- Data model description
- Project structure
- Quick start guide
- API endpoints summary
- Testing instructions
- Dependencies list
- Feature highlights
- Implementation details
- Complete checklist

**Status:** ✅ Complete

---

### `API_DOCUMENTATION.md`
**Purpose:** Detailed API reference
**Contains:**
- Overview and base URL
- Data model and examples
- Complete endpoint documentation
- Request/response examples
- curl examples for all endpoints
- Validation rules
- Middleware information
- Error codes and responses
- Response format definition
- HTTP status codes reference
- Initial data listing
- Testing with Postman
- Technologies used
- Project structure
- File-by-file descriptions

**Status:** ✅ Complete

---

### `TESTING_GUIDE.md`
**Purpose:** Step-by-step testing instructions
**Contains:**
- Server startup instructions
- Detailed endpoint testing
- URL, curl, and PowerShell examples
- Expected responses for each endpoint
- Validation error testing
- Error handling tests
- Middleware verification
- Complete test sequence
- Quick check boxes
- Postman import instructions
- Troubleshooting guide

**Status:** ✅ Complete

---

## 🧪 Test Files

### `test.js`
**Purpose:** Automated API test script
**Key Responsibilities:**
- Test all 5 endpoints (GET all, GET one, POST, PUT, DELETE)
- Verify validation errors
- Check 404 handling
- Display colored console output
- Run complete test sequence
- Show final inventory state

**Usage:**
```bash
npm run dev  # Terminal 1
node test.js # Terminal 2
```

**Status:** ✅ Complete

---

## 📮 Postman Files

### `Postman_Collection.json`
**Purpose:** Ready-to-import Postman collection
**Contains:**
- 10 pre-configured requests
- Base URL variable
- Item ID variable
- Requests:
  1. GET All Items
  2. GET Item by ID
  3. POST Create New Item
  4. PUT Update Item
  5. DELETE Remove Item
  6. Validation - Invalid Item Name
  7. Validation - Invalid Condition
  8. Validation - Invalid Quantity
  9. 404 - Non-existent Item
  10. 404 - Invalid Route

**Usage:**
1. Open Postman
2. Click Import
3. Select Postman_Collection.json
4. Start testing

**Status:** ✅ Complete

---

## ⚙️ Configuration Files

### `package.json`
**Purpose:** Node.js project configuration
**Current State:**
- Name: inventory-api
- Version: 1.0.0
- Dependencies: express, zod
- Dev Dependencies: typescript, ts-node-dev, @types/express, @types/node
- Scripts:
  - `dev`: ts-node-dev with hot reload
  - `build`: TypeScript compilation
  - `start`: Run compiled JavaScript

**Status:** ✅ Complete

---

### `tsconfig.json`
**Purpose:** TypeScript compiler configuration
**Current Settings:**
- Target: ES2020
- Module: CommonJS
- rootDir: src
- outDir: dist
- Strict: true
- esModuleInterop: true

**Status:** ✅ Complete

---

## 📁 Output Directories

### `dist/`
**Purpose:** Compiled JavaScript output
**Generated by:** `npm run build`
**Contains:** Compiled .js files from TypeScript
**Status:** Generated on build, not in git

---

## 📋 File Checklist

### Source Code ✅
- [x] app.ts - Express setup
- [x] server.ts - Entry point
- [x] data/items.ts - Database
- [x] middleware/logger.ts - Logging
- [x] routes/items.routes.ts - Endpoints
- [x] schemas/items.schema.ts - Validation
- [x] types/item.type.ts - Types

### Documentation ✅
- [x] README.md - Main documentation
- [x] API_DOCUMENTATION.md - API reference
- [x] TESTING_GUIDE.md - Testing guide
- [x] PROJECT_FILES.md - This file

### Testing ✅
- [x] test.js - Automated tests
- [x] Postman_Collection.json - Postman tests

### Configuration ✅
- [x] package.json - Dependencies
- [x] tsconfig.json - TypeScript config

---

## 🚀 Quick Reference

### To Start Development
```bash
npm install           # Install dependencies
npm run dev           # Start server with hot reload
# Server at http://localhost:3000
```

### To Build for Production
```bash
npm run build         # Compile TypeScript to dist/
npm start             # Run compiled JavaScript
```

### To Test
```bash
npm run dev                    # Terminal 1
node test.js                   # Terminal 2
# OR import Postman_Collection.json into Postman
```

### Files to Check First
1. **README.md** - Overview and quick start
2. **API_DOCUMENTATION.md** - API endpoint details
3. **TESTING_GUIDE.md** - How to test each endpoint
4. **src/routes/items.routes.ts** - All endpoint implementations
5. **src/schemas/items.schema.ts** - Validation rules

---

## 📊 Statistics

| Metric | Count |
|--------|-------|
| Source Files | 7 |
| Documentation Files | 4 |
| Test/Example Files | 2 |
| Config Files | 2 |
| **Total Files** | **15** |
| API Endpoints | 5 (GET, POST, PUT, DELETE + extra GET) |
| Initial Data Items | 5 |
| Validation Rules | 4 |
| HTTP Status Codes Used | 4 (200, 201, 400, 404) |

---

## ✅ Lab Exercise Completion Status

### Lab Exercise 1: Basic Setup
- ✅ Express + TypeScript server
- ✅ app.ts, server.ts organization
- ✅ Logger middleware (logger.ts)
- ✅ GET /api/items endpoint
- ✅ 5 initial inventory items
- ✅ 404 error handling
- ✅ Testable with Postman/browser

### Lab Exercise 2: CRUD & Validation
- ✅ POST endpoint (create)
- ✅ PUT endpoint (update)
- ✅ DELETE endpoint (delete)
- ✅ GET by ID endpoint
- ✅ Zod input validation
- ✅ String trimming
- ✅ Min length validation
- ✅ Integer validation
- ✅ Condition enum validation
- ✅ Prevent client-sent ID
- ✅ Consistent response format
- ✅ Proper HTTP status codes
- ✅ Comprehensive error handling

**Status: ALL REQUIREMENTS COMPLETED ✅**

---

## 🎯 Key Features

### Type Safety
- Full TypeScript coverage
- Strict mode enabled
- All imports typed
- All functions typed

### Validation
- Zod schema validation
- String trimming
- Min/max validation
- Type enforcement
- Enum validation
- Strict field checking

### Error Handling
- Try-catch blocks
- 400 for validation errors
- 404 for missing resources
- 404 for invalid routes
- Consistent error format

### Response Format
- Success: {success: true, message, data}
- Error: {success: false, message}
- Consistent across all endpoints

### Middleware
- Request logging
- ISO timestamp format
- All requests logged

---

**Project Status: COMPLETE AND TESTED ✅**

All source code is production-ready and fully documented.
