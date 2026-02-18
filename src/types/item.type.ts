export type ItemCondition = "good" | "needs_repair" | "for_replacement";

export interface Item {
  id: number;
  itemName: string;
  category: string;
  quantity: number;
  condition: ItemCondition;
}

export default Item;

