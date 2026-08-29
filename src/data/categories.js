export const categories = [
  {
    id: 'audio',
    name: 'Audio',
    description: 'Headphones, earbuds and speakers.',
    image: '/images/audio.svg',
  },
  {
    id: 'laptops',
    name: 'Laptops',
    description: 'Everyday and creator laptops.',
    image: '/images/laptop.svg',
  },
  {
    id: 'wearables',
    name: 'Wearables',
    description: 'Smartwatches and fitness bands.',
    image: '/images/wearable.svg',
  },
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Controllers, headsets and gear.',
    image: '/images/gaming.svg',
  },
  {
    id: 'smart-home',
    name: 'Smart Home',
    description: 'Hubs, plugs and smart lighting.',
    image: '/images/smarthome.svg',
  },
];

export function getCategoryById(id) {
  return categories.find((c) => c.id === id);
}
