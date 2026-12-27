export const photos = [
  { id: "1", color: "bg-rose-300", title: "夕焼け" },
  { id: "2", color: "bg-sky-300", title: "青空" },
  { id: "3", color: "bg-emerald-300", title: "森" },
  { id: "4", color: "bg-amber-300", title: "砂浜" },
];

export function findPhoto(id: string) {
  return photos.find((photo) => photo.id === id);
}
