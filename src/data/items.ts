import { Item } from "../types/item.type";

export let items: Item[] = [
  { id: 1, itemName: "Keyboard", category: "Peripheral", quantity: 25, condition: "good" },
  { id: 2, itemName: "Mouse", category: "Peripheral", quantity: 30, condition: "good" },
  { id: 3, itemName: "Router", category: "Network", quantity: 10, condition: "needs_repair" },
  { id: 4, itemName: "Monitor", category: "Display", quantity: 8, condition: "good" },
  { id: 5, itemName: "Printer", category: "Peripheral", quantity: 5, condition: "for_replacement" }
];

export default items;
