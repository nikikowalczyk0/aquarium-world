const imagePath = (fileName) =>
  `${import.meta.env.BASE_URL}images/${fileName}`


export const zones = [
  {
    id: 1,
    slug: 'coral-reef',
    name: 'Coral Reef Zone',
    tagline: 'A living city of colour',
    description:
      'Discover tropical fish, vibrant corals and the extraordinary relationships that keep reefs alive.',
    experience: 'Interactive reef discovery',
    image: imagePath('coral-reef.png'),
    imagePosition: 'center',
  },
  {
    id: 2,
    slug: 'deep-sea',
    name: 'Deep Sea Trench',
    tagline: 'Journey into the unknown',
    description:
      'Enter a mysterious world of darkness and meet creatures adapted to extreme ocean conditions.',
    experience: 'Immersive deep-sea tunnel',
    image: imagePath('deep-sea.png'),
    imagePosition: 'center',
  },
  {
    id: 3,
    slug: 'rockpools',
    name: 'Coastal Rockpools',
    tagline: 'Life between the tides',
    description:
      'Explore changing coastal habitats and discover the animals that survive among rocks and waves.',
    experience: 'Hands-on rockpool activity',
    image: imagePath('rockpools.png'),
    imagePosition: 'center',
  },
  {
    id: 4,
    slug: 'rainforest-river',
    name: 'Freshwater Rivers & Rainforest',
    tagline: 'From river to rainforest',
    description:
      'Travel through tropical freshwater habitats filled with fascinating fish and rainforest wildlife.',
    experience: 'Rainforest discovery trail',
    image: imagePath('rainforest-river.png'),
    imagePosition: 'center',
  },
]
