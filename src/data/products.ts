export const categories = [
  'Whole Spices',
  'Ground Spices',
  'Botanical Powders',
  'Vegetable Powders',
  'Herbal Powders',
  'Custom Sourcing',
] as const

export type Category = (typeof categories)[number]

export interface Spec {
  label: string
  value: string
}

export interface Product {
  slug: string
  name: string
  category: Category
  summary: string
  overview: string
  botanicalName: string | null
  origin: string
  grades: string
  specifications: Spec[]
  testing: string[]
  packaging: string[]
  storage: string
  shelfLife: string
  moq: string
  applications: string[]
  coa: string
  image: string
  imageAlt: string
  featured: boolean
  emphasis: boolean
  sortOrder: number
}

const upon = 'Available upon request'

const packaging = [
  'Multi-wall paper bags',
  'Lined poly bags',
  'Jumbo bags',
  'Cartons',
  'Buyer-specified packaging, once artwork and destination rules are confirmed',
]

const testing = [
  'Product identity',
  'Moisture',
  'Microbiology',
  'Heavy metals',
  'Pesticide residue',
  'Foreign matter',
]

function specs(labels: string[]): Spec[] {
  return labels.map((label) => ({ label, value: upon }))
}

const shared = {
  origin: 'India',
  grades: upon,
  packaging,
  storage: upon,
  shelfLife: upon,
  moq: upon,
  coa: 'A Certificate of Analysis can be requested for the batch. It is issued by an independent laboratory and is not published as a standing result on this page.',
}

export const products: Product[] = [
  {
    slug: 'turmeric-powder',
    name: 'Turmeric powder',
    category: 'Ground Spices',
    summary: 'Ground turmeric for colour and seasoning, milled to the mesh agreed for the order.',
    overview:
      'Turmeric powder prepared for food manufacturers and seasoning houses. Curcumin, colour and mesh are confirmed against the buyer’s specification and reported with the batch, not assumed from a catalogue average.',
    botanicalName: 'Curcuma longa',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Colour', 'Curcumin', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Seasoning blends', 'Sauces and prepared foods', 'Snack flavourings', 'Further blending'],
    image: '/images/products/turmeric-powder.webp',
    imageAlt: 'A ceramic bowl of golden turmeric powder on limestone',
    featured: true,
    emphasis: true,
    sortOrder: 1,
  },
  {
    slug: 'red-chilli-powder',
    name: 'Red chilli powder',
    category: 'Ground Spices',
    summary: 'Ground red chilli for heat and colour. Pungency and mesh are set with the buyer.',
    overview:
      'Red chilli powder for industrial kitchens and blend manufacturers. Heat units, colour and particle size are agreed before milling. The batch report states the result; this page does not publish a generic pungency claim.',
    botanicalName: 'Capsicum annuum',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Colour', 'Pungency', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Spice blends', 'Sauces', 'Snack seasonings', 'Pickles and condiments'],
    image: '/images/products/red-chilli-powder.webp',
    imageAlt: 'A ceramic bowl of deep red chilli powder on limestone',
    featured: true,
    emphasis: false,
    sortOrder: 2,
  },
  {
    slug: 'moringa-leaf-powder',
    name: 'Moringa leaf powder',
    category: 'Botanical Powders',
    summary: 'Dried moringa leaf, milled for foods that specify a green botanical powder.',
    overview:
      'Moringa leaf is dried and milled to the fineness requested. It is offered as a food ingredient. No health or medicinal effect is claimed on this page. Leaf source, moisture and microbiology are confirmed per batch.',
    botanicalName: 'Moringa oleifera',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Colour', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Savoury blends', 'Soups and broths', 'Foods that specify dried moringa leaf'],
    image: '/images/products/moringa-leaf-powder.webp',
    imageAlt: 'Green moringa leaf powder in a ceramic bowl beside fresh moringa leaves',
    featured: true,
    emphasis: true,
    sortOrder: 3,
  },
  {
    slug: 'beetroot-powder',
    name: 'Beetroot powder',
    category: 'Vegetable Powders',
    summary: 'Dried beetroot, milled for colour and flavour in foods and dry blends.',
    overview:
      'Beetroot powder for manufacturers who need a dehydrated vegetable ingredient. Colour strength and mesh are agreed in the specification. It is a food ingredient, not a retail supplement.',
    botanicalName: 'Beta vulgaris',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Colour', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Colour in foods', 'Dry blends', 'Soups and savoury mixes', 'Bakery inclusions where specified'],
    image: '/images/products/beetroot-powder.webp',
    imageAlt: 'Magenta beetroot powder in a ceramic bowl beside a cut beetroot',
    featured: true,
    emphasis: true,
    sortOrder: 4,
  },
  {
    slug: 'cumin-seeds',
    name: 'Cumin seeds',
    category: 'Whole Spices',
    summary: 'Whole cumin, cleaned for milling or for use as a whole spice.',
    overview:
      'Whole cumin seeds supplied for processors and food manufacturers. Seed size, admixture and moisture are confirmed to the agreed grade. The seeds can be shipped whole or discussed for milling under a separate specification.',
    botanicalName: 'Cuminum cyminum',
    ...shared,
    specifications: specs(['Seed size', 'Moisture', 'Admixture', 'Foreign matter', 'Volatile oil', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Whole-spice packs for industry', 'Further milling', 'Seasoning manufacture', 'Pickling and savoury foods'],
    image: '/images/products/cumin-seeds.webp',
    imageAlt: 'Whole cumin seeds in a ceramic bowl on limestone',
    featured: true,
    emphasis: false,
    sortOrder: 5,
  },
  {
    slug: 'coriander-powder',
    name: 'Coriander powder',
    category: 'Ground Spices',
    summary: 'Ground coriander for savoury blends, with mesh agreed before the order.',
    overview:
      'Coriander powder milled for blend houses and food plants. Aroma, mesh and moisture are part of the specification rather than a fixed catalogue grade.',
    botanicalName: 'Coriandrum sativum',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Volatile oil', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Curry and seasoning blends', 'Savoury foods', 'Snack flavours', 'Further compounding'],
    image: '/images/products/coriander-powder.webp',
    imageAlt: 'A ceramic bowl of warm tan coriander powder',
    featured: true,
    emphasis: false,
    sortOrder: 6,
  },
  {
    slug: 'black-pepper',
    name: 'Black pepper',
    category: 'Whole Spices',
    summary: 'Whole black pepper graded for food manufacture or further milling.',
    overview:
      'Whole black pepper for buyers who specify density, size and cleanliness. Piperine and moisture can be tested for the batch. No single grade is presented here as the house standard until a buyer’s specification is agreed.',
    botanicalName: 'Piper nigrum',
    ...shared,
    specifications: specs(['Grade / size', 'Moisture', 'Density', 'Foreign matter', 'Piperine', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Whole-spice supply', 'Grinding', 'Seasoning blends', 'Processed foods'],
    image: '/images/products/black-pepper.webp',
    imageAlt: 'Whole black peppercorns in a ceramic bowl',
    featured: true,
    emphasis: true,
    sortOrder: 7,
  },
  {
    slug: 'ginger-powder',
    name: 'Ginger powder',
    category: 'Ground Spices',
    summary: 'Dried ginger milled for flavour in foods, beverages and blends.',
    overview:
      'Ginger powder produced from dried ginger to an agreed mesh. Flavour strength is confirmed by specification and, where requested, by laboratory testing of the batch.',
    botanicalName: 'Zingiber officinale',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Volatile oil', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Seasoning blends', 'Bakery and confectionery where specified', 'Beverages', 'Savoury foods'],
    image: '/images/products/ginger-powder.webp',
    imageAlt: 'Pale ginger powder in a ceramic bowl beside dried ginger root',
    featured: true,
    emphasis: false,
    sortOrder: 8,
  },
  {
    slug: 'amla-powder',
    name: 'Amla powder',
    category: 'Herbal Powders',
    summary: 'Dried amla fruit, milled for herbal foods and blends.',
    overview:
      'Amla powder is offered as a dried fruit ingredient for foods and blends. Nutritional or therapeutic claims are not made here. Mesh, moisture and microbiology are available for the batch on request.',
    botanicalName: 'Phyllanthus emblica',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Colour', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Herbal food blends', 'Further formulation', 'Foods that specify dried amla'],
    image: '/images/products/amla-powder.webp',
    imageAlt: 'Greenish-tan amla powder in a ceramic bowl',
    featured: true,
    emphasis: false,
    sortOrder: 9,
  },
  {
    slug: 'dehydrated-vegetable-powders',
    name: 'Dehydrated vegetable powders',
    category: 'Vegetable Powders',
    summary: 'Vegetable powders prepared to a named crop and mesh. The crop is confirmed before quotation.',
    overview:
      'Dehydrated vegetable powders are quoted against a named raw material, such as onion, garlic, carrot, spinach or another crop that can be sourced and tested. The product name on the specification identifies the crop. A mixed powder is supplied only when the blend is written down and agreed.',
    botanicalName: null,
    ...shared,
    specifications: specs(['Crop', 'Mesh', 'Moisture', 'Colour', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Soups and sauces', 'Seasoning systems', 'Ready-meal bases', 'Dry culinary blends'],
    image: '/images/products/vegetable-powders.webp',
    imageAlt: 'Four bowls of dehydrated vegetable powders in orange, green, magenta and cream',
    featured: true,
    emphasis: false,
    sortOrder: 10,
  },
  {
    slug: 'onion-powder',
    name: 'Onion powder',
    category: 'Vegetable Powders',
    summary: 'Dehydrated onion milled to a fine, free-flowing powder for seasoning and food manufacturing.',
    overview:
      'Onion powder made from dehydrated onions and milled to the mesh agreed for the order. Pungency, colour and moisture are confirmed against the specification, with laboratory testing of the batch on request.',
    botanicalName: 'Allium cepa',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Colour', 'Pungency', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Seasoning blends', 'Soups and sauces', 'Snack coatings', 'Ready-meal bases'],
    image: '/images/products/onion-powder.webp',
    imageAlt: 'Pale cream onion powder in a ceramic bowl',
    featured: true,
    emphasis: false,
    sortOrder: 12,
  },
  {
    slug: 'garlic-powder',
    name: 'Garlic powder',
    category: 'Vegetable Powders',
    summary: 'Dehydrated garlic milled to a fine powder with a strong, clean garlic flavour.',
    overview:
      'Garlic powder produced from dehydrated garlic cloves and milled to the mesh agreed for the order. Flavour strength, moisture and microbiology are confirmed against the specification for each batch.',
    botanicalName: 'Allium sativum',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Colour', 'Allicin potential', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Seasoning blends', 'Marinades and rubs', 'Snack coatings', 'Sauces and dressings'],
    image: '/images/products/garlic-powder.webp',
    imageAlt: 'Off-white garlic powder in a ceramic bowl',
    featured: true,
    emphasis: false,
    sortOrder: 13,
  },
  {
    slug: 'tomato-powder',
    name: 'Tomato powder',
    category: 'Vegetable Powders',
    summary: 'Spray- or drum-dried tomato powder with a rich red colour and tangy flavour.',
    overview:
      'Tomato powder made from ripe tomatoes, dried and milled for instant soups, sauces and seasonings. Colour, acidity, solubility and moisture are confirmed against the agreed specification.',
    botanicalName: 'Solanum lycopersicum',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Colour', 'Acidity', 'Solubility', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Instant soups', 'Sauces and ketchup bases', 'Snack seasonings', 'Ready meals'],
    image: '/images/products/tomato-powder.webp',
    imageAlt: 'Bright red tomato powder in a ceramic bowl',
    featured: true,
    emphasis: false,
    sortOrder: 14,
  },
  {
    slug: 'purple-yam-powder',
    name: 'Purple yam powder',
    category: 'Vegetable Powders',
    summary: 'Dried purple yam (ube) powder with a natural violet colour for foods and beverages.',
    overview:
      'Purple yam powder made from dried purple yam and milled to a fine powder. Valued for its natural violet colour in desserts, bakery and beverages. Colour, moisture and microbiology are confirmed for the batch.',
    botanicalName: 'Dioscorea alata',
    ...shared,
    specifications: specs(['Mesh', 'Moisture', 'Colour', 'Foreign matter', 'Microbiology', 'Heavy metals', 'Pesticide residue']),
    testing,
    applications: ['Desserts and ice cream', 'Bakery', 'Beverages and smoothies', 'Natural food colouring'],
    image: '/images/products/purple-yam-powder.webp',
    imageAlt: 'Violet purple yam powder in a ceramic bowl',
    featured: true,
    emphasis: false,
    sortOrder: 15,
  },
  {
    slug: 'custom-sourcing',
    name: 'Custom sourcing',
    category: 'Custom Sourcing',
    summary: 'A botanical or dehydrated ingredient that is not listed can be quoted against your specification.',
    overview:
      'Send the botanical name, physical form, destination and any certification the buyer requires. We confirm whether it can be sourced in India, tested and documented before a quotation is issued. Listing this service is not a promise that every crop is available.',
    botanicalName: null,
    origin: 'India, confirmed before quotation',
    grades: upon,
    specifications: specs(['Botanical identity', 'Physical form', 'Mesh or size', 'Moisture', 'Certification requested', 'Destination rules']),
    testing,
    packaging,
    storage: upon,
    shelfLife: upon,
    moq: upon,
    applications: ['Ingredients specified by the buyer and confirmed before production'],
    coa: shared.coa,
    image: '/images/products/custom-sourcing.webp',
    imageAlt: 'Rows of a green crop in warm morning light',
    featured: false,
    emphasis: false,
    sortOrder: 20,
  },
]

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}
