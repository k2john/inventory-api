#!/usr/bin/env node
/**
 * Test Script for Inventory API
 * 
 * Usage: node test.js (after compiling or with ts-node)
 * 
 * This script tests all API endpoints
 */

const BASE_URL = "http://localhost:3000/api/items";

// Color codes for console output
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  blue: "\x1b[36m"
};

const log = {
  success: (msg) => console.log(`${colors.green}✓ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}✗ ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ ${msg}${colors.reset}`),
  header: (msg) => console.log(`\n${colors.yellow}═══════════════════════════════════${colors.reset}\n${colors.yellow}${msg}${colors.reset}\n${colors.yellow}═══════════════════════════════════${colors.reset}\n`)
};

async function testAPI() {
  log.header("🚀 Starting Inventory API Tests");

  try {
    // Test 1: GET all items
    log.header("Test 1: GET /api/items (Retrieve All Items)");
    let response = await fetch(BASE_URL);
    let data = await response.json();
    
    if (response.ok && data.success && Array.isArray(data.data)) {
      log.success(`Retrieved ${data.data.length} items`);
      console.log(JSON.stringify(data, null, 2));
    } else {
      log.error("Failed to retrieve items");
    }

    // Test 2: GET item by ID
    log.header("Test 2: GET /api/items/:id (Get Single Item)");
    response = await fetch(`${BASE_URL}/1`);
    data = await response.json();
    
    if (response.ok && data.success && data.data.id === 1) {
      log.success(`Retrieved item with ID 1: ${data.data.itemName}`);
      console.log(JSON.stringify(data, null, 2));
    } else {
      log.error("Failed to retrieve item by ID");
    }

    // Test 3: POST - Create new item
    log.header("Test 3: POST /api/items (Create New Item)");
    const newItem = {
      itemName: "USB Cable",
      category: "Accessory",
      quantity: 50,
      condition: "good"
    };
    
    response = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem)
    });
    data = await response.json();
    
    if (response.status === 201 && data.success) {
      log.success(`Created item with ID ${data.data.id}`);
      console.log(JSON.stringify(data, null, 2));
    } else {
      log.error("Failed to create item");
    }

    const createdItemId = data.data?.id;

    // Test 4: PUT - Update item
    log.header("Test 4: PUT /api/items/:id (Update Item)");
    const updatedItem = {
      itemName: "USB Cable 3.0",
      category: "Accessory",
      quantity: 45,
      condition: "good"
    };
    
    response = await fetch(`${BASE_URL}/${createdItemId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedItem)
    });
    data = await response.json();
    
    if (response.ok && data.success) {
      log.success(`Updated item with ID ${createdItemId}`);
      console.log(JSON.stringify(data, null, 2));
    } else {
      log.error("Failed to update item");
    }

    // Test 5: DELETE - Delete item
    log.header("Test 5: DELETE /api/items/:id (Delete Item)");
    response = await fetch(`${BASE_URL}/${createdItemId}`, {
      method: "DELETE"
    });
    data = await response.json();
    
    if (response.ok && data.success) {
      log.success(`Deleted item with ID ${createdItemId}`);
      console.log(JSON.stringify(data, null, 2));
    } else {
      log.error("Failed to delete item");
    }

    // Test 6: Validation Error - POST with invalid data
    log.header("Test 6: Validation Error (POST with invalid itemName)");
    const invalidItem = {
      itemName: "S",  // Too short
      category: "Accessory",
      quantity: 50,
      condition: "good"
    };
    
    response = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(invalidItem)
    });
    data = await response.json();
    
    if (response.status === 400 && !data.success) {
      log.success(`Validation correctly rejected invalid input: "${data.message}"`);
      console.log(JSON.stringify(data, null, 2));
    } else {
      log.error("Validation did not work as expected");
    }

    // Test 7: 404 - Item not found
    log.header("Test 7: 404 Error (GET non-existent item)");
    response = await fetch(`${BASE_URL}/999`);
    data = await response.json();
    
    if (response.status === 404 && !data.success) {
      log.success(`Correctly returned 404: "${data.message}"`);
      console.log(JSON.stringify(data, null, 2));
    } else {
      log.error("404 handling did not work as expected");
    }

    // Test 8: Verify final state
    log.header("Test 8: Final State - GET All Items");
    response = await fetch(BASE_URL);
    data = await response.json();
    
    if (response.ok && data.success) {
      log.success(`Final item count: ${data.data.length}`);
      console.log(`
Total Items in DB: ${data.data.length}
Items: ${data.data.map((i) => `${i.id}. ${i.itemName})`).join(", ")}
      `);
    }

    log.header("✅ All Tests Completed Successfully!");

  } catch (error) {
    log.error(`Test failed with error: ${error.message}`);
    console.error(error);
  }
}

// Run tests
testAPI();
