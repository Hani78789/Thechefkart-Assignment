export const mockDishes = [
  // STARTERS
  {
    id: 1,
    categoryId: 1,
    name: "Paneer Tikka",
    mealType: "STARTER",
    type: "VEG",
    description:
      "Grilled paneer cubes marinated in spices and yogurt, served with mint chutney.",
    image:
      "https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 1,
      name: "North Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "GRILLED",
    forChefit: true,
    forParty: true,
    ingredients: [
      "Paneer",
      "Yogurt",
      "Garam Masala",
      "Ginger-Garlic Paste",
      "Bell Peppers",
      "Onions",
      "Mint Chutney",
    ],
  },
  {
    id: 2,
    categoryId: 2,
    name: "Chicken Seekh Kebab",
    mealType: "STARTER",
    type: "NON-VEG",
    description:
      "Minced chicken mixed with spices and grilled to perfection on skewers.",
    image:
      "https://images.pexels.com/photos/2267833/pexels-photo-2267833.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 2,
      name: "Mughlai",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/mughlai.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "KEBAB",
    forChefit: true,
    forParty: true,
    ingredients: [
      "Minced Chicken",
      "Onions",
      "Ginger-Garlic",
      "Red Chili Powder",
      "Garam Masala",
      "Coriander",
      "Mint",
    ],
  },
  {
    id: 3,
    categoryId: 3,
    name: "Vegetable Spring Rolls",
    mealType: "STARTER",
    type: "VEG",
    description:
      "Crispy rolls filled with fresh vegetables and served with sweet and sour sauce.",
    image:
      "https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 3,
      name: "Chinese",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/chinese.png",
      isRecommendedForMealSuggestion: false,
    },
    dishType: "FRIED",
    forChefit: false,
    forParty: true,
    ingredients: [
      "Cabbage",
      "Carrots",
      "Bell Peppers",
      "Spring Roll Sheets",
      "Soy Sauce",
      "Vinegar",
      "Cornflour",
    ],
  },

  // MAIN COURSE
  {
    id: 4,
    categoryId: 1,
    name: "Kadhai Paneer",
    mealType: "MAIN COURSE",
    type: "VEG",
    description:
      "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    image:
      "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 1,
      name: "North Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "CURRY",
    forChefit: true,
    forParty: true,
    ingredients: [
      "Paneer",
      "Tomatoes",
      "Onions",
      "Capsicum",
      "Ginger-Garlic",
      "Cumin Seeds",
      "Coriander Powder",
      "Red Chili Powder",
    ],
  },
  {
    id: 5,
    categoryId: 2,
    name: "Butter Chicken",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description:
      "Tender chicken pieces in rich tomato-based creamy gravy with butter and cream.",
    image:
      "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 2,
      name: "Mughlai",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/mughlai.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "CURRY",
    forChefit: true,
    forParty: true,
    ingredients: [
      "Chicken",
      "Tomatoes",
      "Butter",
      "Cream",
      "Cashews",
      "Garam Masala",
      "Fenugreek Leaves",
      "Ginger-Garlic",
    ],
  },
  {
    id: 6,
    categoryId: 4,
    name: "Dal Makhani",
    mealType: "MAIN COURSE",
    type: "VEG",
    description:
      "Creamy black lentils slow-cooked with butter, cream, and aromatic spices.",
    image:
      "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 4,
      name: "Punjabi",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/punjabi.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "DAL",
    forChefit: true,
    forParty: true,
    ingredients: [
      "Black Lentils",
      "Red Kidney Beans",
      "Butter",
      "Cream",
      "Tomatoes",
      "Ginger-Garlic",
      "Cumin",
      "Garam Masala",
    ],
  },
  {
    id: 7,
    categoryId: 5,
    name: "Fish Curry",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description:
      "Fresh fish cooked in coconut-based curry with traditional South Indian spices.",
    image:
      "https://images.pexels.com/photos/3926124/pexels-photo-3926124.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 5,
      name: "South Indian",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/south_indian.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "CURRY",
    forChefit: true,
    forParty: true,
    ingredients: [
      "Fish",
      "Coconut Milk",
      "Tamarind",
      "Curry Leaves",
      "Mustard Seeds",
      "Turmeric",
      "Red Chilies",
      "Coriander",
    ],
  },

  // DESSERTS
  {
    id: 8,
    categoryId: 6,
    name: "Gulab Jamun",
    mealType: "DESSERT",
    type: "VEG",
    description: "Soft milk dumplings soaked in cardamom-flavored sugar syrup.",
    image:
      "https://images.pexels.com/photos/3659862/pexels-photo-3659862.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 6,
      name: "Indian Sweets",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/sweets.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "SWEET",
    forChefit: true,
    forParty: true,
    ingredients: [
      "Milk Powder",
      "All Purpose Flour",
      "Sugar",
      "Cardamom",
      "Rose Water",
      "Ghee",
      "Milk",
    ],
  },
  {
    id: 9,
    categoryId: 6,
    name: "Chocolate Lava Cake",
    mealType: "DESSERT",
    type: "VEG",
    description:
      "Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.",
    image:
      "https://images.pexels.com/photos/2144112/pexels-photo-2144112.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 7,
      name: "Continental",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/continental.png",
      isRecommendedForMealSuggestion: false,
    },
    dishType: "CAKE",
    forChefit: true,
    forParty: true,
    ingredients: [
      "Dark Chocolate",
      "Butter",
      "Eggs",
      "Sugar",
      "All Purpose Flour",
      "Vanilla Extract",
      "Ice Cream",
    ],
  },
  {
    id: 10,
    categoryId: 6,
    name: "Ras Malai",
    mealType: "DESSERT",
    type: "VEG",
    description:
      "Soft cottage cheese dumplings in sweetened thickened milk flavored with cardamom and pistachios.",
    image:
      "https://images.pexels.com/photos/4040643/pexels-photo-4040643.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 6,
      name: "Indian Sweets",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/sweets.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "SWEET",
    forChefit: true,
    forParty: true,
    ingredients: [
      "Cottage Cheese",
      "Milk",
      "Sugar",
      "Cardamom",
      "Pistachios",
      "Almonds",
      "Saffron",
    ],
  },

  // SIDES
  {
    id: 11,
    categoryId: 8,
    name: "Jeera Rice",
    mealType: "SIDES",
    type: "VEG",
    description:
      "Fragrant basmati rice cooked with cumin seeds and whole spices.",
    image:
      "https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 8,
      name: "Rice & Breads",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/rice.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "RICE",
    forChefit: false,
    forParty: true,
    ingredients: [
      "Basmati Rice",
      "Cumin Seeds",
      "Bay Leaves",
      "Cinnamon",
      "Green Cardamom",
      "Ghee",
      "Salt",
    ],
  },
  {
    id: 12,
    categoryId: 8,
    name: "Butter Naan",
    mealType: "SIDES",
    type: "VEG",
    description:
      "Soft leavened bread brushed with butter and cooked in tandoor.",
    image:
      "https://images.pexels.com/photos/5560021/pexels-photo-5560021.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 8,
      name: "Rice & Breads",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/rice.png",
      isRecommendedForMealSuggestion: true,
    },
    dishType: "BREAD",
    forChefit: true,
    forParty: true,
    ingredients: [
      "All Purpose Flour",
      "Yogurt",
      "Yeast",
      "Sugar",
      "Salt",
      "Baking Powder",
      "Butter",
      "Milk",
    ],
  },
  {
    id: 13,
    categoryId: 9,
    name: "Mixed Vegetable Salad",
    mealType: "SIDES",
    type: "VEG",
    description:
      "Fresh mixed vegetables with cucumber, tomatoes, onions, and lemon dressing.",
    image:
      "https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 9,
      name: "Healthy",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/healthy.png",
      isRecommendedForMealSuggestion: false,
    },
    dishType: "SALAD",
    forChefit: false,
    forParty: true,
    ingredients: [
      "Cucumber",
      "Tomatoes",
      "Onions",
      "Carrots",
      "Bell Peppers",
      "Lemon Juice",
      "Olive Oil",
      "Salt",
      "Black Pepper",
    ],
  },
  {
    id: 14,
    categoryId: 8,
    name: "Garlic Bread",
    mealType: "SIDES",
    type: "VEG",
    description: "Crispy bread slices topped with garlic butter and herbs.",
    image:
      "https://images.pexels.com/photos/2144112/pexels-photo-2144112.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: {
      id: 7,
      name: "Continental",
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/continental.png",
      isRecommendedForMealSuggestion: false,
    },
    dishType: "BREAD",
    forChefit: false,
    forParty: true,
    ingredients: [
      "Bread Slices",
      "Garlic",
      "Butter",
      "Parsley",
      "Oregano",
      "Salt",
      "Black Pepper",
    ],
  },
];
