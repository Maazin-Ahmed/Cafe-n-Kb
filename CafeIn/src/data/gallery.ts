export interface Photo {
  id: string;
  alt: string;
  category: string;
  widths: number[];
  height: number;
}
// The artwork comes from the client’s order poster. These are illustrations, not venue photographs.
export const arch: Photo = {
  id: "arch",
  alt: "Cafe!n Café & More, framed by blue floral tiles and a lantern",
  category: "Brand",
  widths: [480, 748],
  height: 308,
};
export const photos: Photo[] = [
  {
    id: "order",
    alt: "Cafe!n ordering poster with tea, a bun and rice dishes",
    category: "Brand",
    widths: [400, 803],
    height: 1020,
  },
  {
    id: "tea",
    alt: "Tea in a floral cup",
    category: "Drinks",
    widths: [181],
    height: 172,
  },
  {
    id: "bun",
    alt: "A filled golden bun",
    category: "Food",
    widths: [204],
    height: 199,
  },
  {
    id: "rice",
    alt: "Chicken biryani on a plate",
    category: "Food",
    widths: [196],
    height: 175,
  },
  {
    id: "sandwich",
    alt: "Grilled sandwich triangles",
    category: "Food",
    widths: [186],
    height: 174,
  },
  {
    id: "cup",
    alt: "Cafe!n takeaway cup",
    category: "Drinks",
    widths: [199],
    height: 192,
  },
];
