export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  rating: number;
  image: string;
  bestseller?: boolean;
  new?: boolean;
  discount?: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Crème Hydratante Visage",
    price: 29.99,
    description: "Hydratation intense pour peau masculine. Formule non grasse à absorption rapide.",
    category: "Soin Visage",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800",
    bestseller: true
  },
  {
    id: 2,
    name: "Gel Douche Énergisant",
    price: 18.50,
    description: "Rafraîchit et dynamise. Parfum boisé pour une sensation de vitalité durable.",
    category: "Corps",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800",
    new: true
  },
  {
    id: 3,
    name: "Shampooing Anti-chute",
    price: 24.99,
    description: "Renforce et stimule les cheveux. Formule à la kératine pour cheveux plus forts.",
    category: "Cheveux",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1626108860662-4dfce5d86598?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800"
  },
  {
    id: 4,
    name: "Huile à Barbe Premium",
    price: 22.50,
    description: "Adoucit et discipline la barbe. Hydratation profonde sans effet gras.",
    category: "Barbe",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1621607512090-e410bcc3d51a?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800",
    bestseller: true
  },
  {
    id: 5,
    name: "Crème Anti-âge Homme",
    price: 39.99,
    description: "Combat les signes de l'âge. Action ciblée sur les rides et ridules.",
    category: "Soin Visage",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1612273515137-e77c9a0c1458?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800",
    discount: 15
  },
  {
    id: 6,
    name: "Déodorant Longue Durée",
    price: 14.99,
    description: "Protection 48h sans aluminium. Parfum frais et masculin.",
    category: "Corps",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800"
  },
  {
    id: 7,
    name: "Sérum Contour des Yeux",
    price: 32.50,
    description: "Réduit poches et cernes. Formule rafraîchissante à effet immédiat.",
    category: "Soin Visage",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1631730134913-d9c73c558239?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800",
    new: true
  },
  {
    id: 8,
    name: "Kit Rasage Premium",
    price: 49.99,
    description: "Expérience de rasage luxueuse. Comprend crème, après-rasage et brosse.",
    category: "Rasage",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1557063673-0493e05da49f?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800",
    bestseller: true
  }
];

export const categories = [
  "Tous les produits",
  "Soin Visage",
  "Corps",
  "Cheveux",
  "Barbe",
  "Rasage"
];

export const testimonials = [
  {
    id: 1,
    name: "Thomas L.",
    role: "Cadre d'entreprise",
    content: "J'utilise les produits depuis 6 mois et ma peau n'a jamais été aussi bonne. Simple, efficace et vraiment adapté aux hommes.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=150"
  },
  {
    id: 2,
    name: "Antoine M.",
    role: "Sportif professionnel",
    content: "Enfin des produits qui tiennent leurs promesses et qui sont pensés pour notre mode de vie actif.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=150"
  },
  {
    id: 3,
    name: "Julien R.",
    role: "Entrepreneur",
    content: "La qualité des produits et le service client sont exceptionnels. Je recommande vivement à tous les hommes soucieux de leur apparence.",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=150"
  }
];
