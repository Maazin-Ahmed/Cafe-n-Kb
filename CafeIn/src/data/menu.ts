export interface MenuItem {
  id: string;
  name: string;
  categoryId: string;
  description?: string;
  price?: number;
  secondPrice?: number;
  image?: string;
  dietaryType?: "veg" | "non-veg" | "egg";
  allergens?: string;
  isFeatured?: boolean;
  isAvailable?: boolean;
}
export interface Category {
  id: string;
  name: string;
}
export const categories: Category[] = [
  { id: "beverages", name: "Hot beverages" },
  { id: "breakfast", name: "Breakfast" },
  { id: "bakery", name: "Bakery" },
  { id: "maggie", name: "Maggie" },
  { id: "friday", name: "Friday special" },
];
// One row per line on the menu. The poster gives two biryani prices without portion labels.
function group(
  categoryId: string,
  rows: [string, number, number?][],
): MenuItem[] {
  return rows.map(([name, price, secondPrice]) => ({
    id: categoryId + "-" + name.toLowerCase().replace(/[^a-z]+/g, "-"),
    categoryId,
    name,
    price,
    secondPrice,
  }));
}
export const items: MenuItem[] = [
  ...group("beverages", [
    ["Tea half", 15],
    ["Tea full", 30],
    ["Black tea", 40],
    ["Green tea", 40],
    ["Coffee", 40],
    ["Black coffee", 30],
    ["Special tea", 40],
    ["Lemon tea", 40],
    ["Cold coffee", 70],
    ["Milk single / double", 40, 60],
  ]),
  ...group("breakfast", [
    ["Bun masala omelette", 80],
    ["Bun cheese masala omelette", 100],
    ["Bun butter omelette", 120],
    ["Plain omelette", 60],
    ["Chessie masala omelette", 90],
    ["Half fry", 60],
    ["Full fry", 70],
    ["Egg bhurji", 100],
    ["Cheese egg bhurji", 120],
    ["Beef kheema", 140],
    ["Chicken kheema", 120],
    ["Chicken cheese kheema", 140],
    ["Chicken kheema with half fry", 150],
    ["Chicken sandwich", 80],
    ["Chicken cheese sandwich", 100],
    ["Chicken grilled sandwich", 120],
    ["Chicken mayo sandwich", 120],
    ["Shahi paratha", 20],
    ["Shahi butter paratha", 30],
  ]),
  ...group("bakery", [
    ["Bun maska", 50],
    ["Bun maska jam", 60],
    ["Broon maska", 50],
    ["Broon maska jam", 60],
    ["Bread butter", 40],
    ["Bread butter jam", 50],
    ["Toast butter", 50],
    ["Toast butter jam", 60],
  ]),
  ...group("maggie", [
    ["Plain Maggie", 70],
    ["Masala Maggie", 80],
    ["Cheese masala Maggie", 100],
  ]),
  ...group("friday", [
    ["Chicken biryani", 100, 160],
    ["Dalcha khana", 120],
    ["Chicken masala", 140],
    ["Chicken korma", 160],
    ["Chicken kadai", 160],
    ["Chicken handi", 240],
    ["Nalli pulav", 100],
    ["Matka biryani", 240],
    ["Jerra rice", 60],
    ["Kebab pav", 40],
  ]),
];
export const menuDocument = "/menu.png";
export const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
});
export function filterMenu(menu: MenuItem[], category: string, query: string) {
  const search = query.trim().toLowerCase();
  return menu.filter(
    (item) =>
      (!category || item.categoryId === category) &&
      item.name.toLowerCase().includes(search),
  );
}
