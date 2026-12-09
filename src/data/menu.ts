export interface MenuItem {
  title: string
  category: string
  description: string
  image: string
  imageAlt: string
}

export const menuItems: MenuItem[] = [
  {
    title: 'Bocados de temporada',
    category: 'Para comenzar',
    description: 'Una primera propuesta para abrir la experiencia.',
    image: 'menu-bites.webp',
    imageAlt: 'Pequeños platos servidos para compartir',
  },
  {
    title: 'A las brasas',
    category: 'Plato principal',
    description: 'Una especialidad que puede dar identidad a la carta.',
    image: 'menu-grill.webp',
    imageAlt: 'Carne a la parrilla acompañada de guarniciones',
  },
  {
    title: 'Al centro de la mesa',
    category: 'Para compartir',
    description: 'Una opción informal para disfrutar en compañía.',
    image: 'menu-sharing.webp',
    imageAlt: 'Plato abundante preparado para compartir',
  },
]
