import { FoodItem, Review } from './types';

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: '1',
    name: "Nylon Khaman",
    description: "Soft, spongy, and absolutely delicious steamed chickpea snack.",
    ingredients: ["Gram flour", "Sugar", "Lemon", "Curry leaves"],
    pricePerKg: 20,
    category: 'Khaman',
    image: "/img/nk.jpg"
  },
  {
    id: '2',
    name: "Vati Dal na Khaman",
    description: "Traditional crushed dal khaman with a slightly coarse texture.",
    ingredients: ["Chana dal", "Green chili", "Ginger", "Asafoetida"],
    pricePerKg: 13,
    category: 'Khaman',
    image: "/img/vk.jpg"
  },
  {
    id: '3',
    name: "White Dhokla",
    description: "Classic fermented rice and urad dal steamed cake.",
    ingredients: ["Rice", "Urad dal", "Pepper", "Ginger"],
    pricePerKg: 15,
    category: 'Dhokla',
    image: "/img/wd.jpg"
  },
  {
    id: '4',
    name: "Sandwich Dhokla",
    description: "Triple layered dhokla with a spicy green chutney filling.",
    ingredients: ["White dhokla batter", "Mint chutney", "Garlic"],
    pricePerKg: 20,
    category: 'Dhokla',
    image: "/img/sd.jpg"
  },
  {
    id: '5',
    name: "Surati Locho",
    description: "Famous street food from Surat, served warm with chutney and sev.",
    ingredients: ["Split gram dal", "Oil", "Locho masala", "Butter"],
    pricePerKg: 25,
    category: 'Snacks',
    image: "/img/sl.jpg"
  },
  {
    id: '6',
    name: "Khandvi",
    description: "Traditional rolls made from gram flour and yogurt.",
    ingredients: ["Besan", "Buttermilk", "Coconut", "Mustard seeds"],
    pricePerKg: 20,
    category: 'Snacks',
    image: "/img/kha.jpg"
  },
  {
    id: '7',
    name: "Patra",
    description: "Colocasia leaves coated with spiced gram flour paste and rolled.",
    ingredients: ["Colocasia leaves", "Tamarind", "Jaggery", "Besan"],
    pricePerKg: 30,
    category: 'Snacks',
    image: "/img/ptr.jpg"
  },
  {
    id: '8',
    name: "Jalebi",
    description: "Deep-fried fermented batter soaked in sugar syrup.",
    ingredients: ["Refined flour", "Saffron", "Curd", "Sugar"],
    pricePerKg: 20,
    category: 'Sweets',
    image: "/img/jl.jpg"
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: "Suresh Patel",
    rating: 5,
    text: "The Nylon Khaman is out of this world! Reminds me of the streets of Surat. Highly recommended.",
    image: "https://picsum.photos/seed/user1/100/100"
  },
  {
    id: '2',
    name: "Priya Shah",
    rating: 5,
    text: "Fresh and authentic. The service is great and the Khandvi was perfectly rolled.",
    image: "https://picsum.photos/seed/user2/100/100"
  },
  {
    id: '3',
    name: "Ankit Mehta",
    rating: 4,
    text: "Best Surati Locho I've had in a long time. The chutney was spicy just like I like it.",
    image: "https://picsum.photos/seed/user3/100/100"
  }
];

export const CONTACT_INFO = {
  name: "Mr. Jogi",
  phone: "+91 98765 43210",
  email: "hello@suratijogikhaman.com",
  address: "Shop 12, Vibrant Plaza, Adajan, Surat, Gujarat 395009"
};
