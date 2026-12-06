// 1. Array of 20 Recipes (Oriental / Middle Eastern, Western, Asian)
var recipes = [
  // --- WESTERN RECIPES ---
  {
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    image: "assets/imgs/Shrimp Scampi.jpeg",
    rating: "4.8",
    reviews: "356",
    difficulty: "Easy",
    cuisine: "Seafood",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    extendedTime: false,
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine or broth",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "36g",
      carbs: "54g",
      fat: "18g",
      fiber: "3g",
      sodium: "620mg",
    },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use fresh garlic for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "assets/imgs/Beef-and-Broccoli-Stir.jpg",
    rating: "4.6",
    reviews: "421",
    difficulty: "Easy",
    cuisine: "American",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    extendedTime: false,
    ingredients: [
      "600g ground beef (80/20 blend)",
      "4 brioche burger buns",
      "4 slices cheddar cheese",
      "1 large tomato, sliced",
      "Crisp lettuce leaves",
      "1 red onion, thinly sliced",
      "Pickles & burger sauce",
      "Salt and black pepper",
    ],
    instructions: [
      "Divide ground beef into 4 equal portions and shape into patties slightly wider than the buns.",
      "Season both sides generously with salt and freshly ground black pepper.",
      "Sear patties on a hot skillet or grill for 3-4 minutes per side.",
      "Place cheddar cheese on top during the last minute of cooking until melted.",
      "Toast the brioche buns lightly with butter until golden.",
      "Assemble burgers with sauce, lettuce, tomato, patty, onions, and pickles.",
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbs: "45g",
      fat: "36g",
      fiber: "4g",
      sodium: "890mg",
    },
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor",
    ],
  },
  {
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    image: "assets/imgs/Lasagna Bolognese.jpg",
    rating: "4.9",
    reviews: "478",
    difficulty: "Intermediate",
    cuisine: "Italian",
    prepTime: "30 min",
    cookTime: "90 min",
    servings: "4 people",
    extendedTime: true,
    ingredients: [
      "12 lasagna pasta sheets",
      "500g ground beef",
      "400g crushed tomatoes",
      "1 onion & 2 carrots, finely diced",
      "500ml creamy béchamel sauce",
      "200g shredded mozzarella",
      "100g grated Parmesan",
      "Fresh basil and olive oil",
    ],
    instructions: [
      "Sauté diced onion and carrots in olive oil until softened, then brown the ground beef.",
      "Stir in crushed tomatoes and herbs; simmer gently for 40 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Spread a thin layer of meat sauce in a baking dish, followed by pasta sheets and béchamel.",
      "Repeat layers and top generously with mozzarella and Parmesan.",
      "Bake for 45 minutes until bubbling and golden brown.",
    ],
    nutrition: {
      calories: "710 kcal",
      protein: "44g",
      carbs: "58g",
      fat: "32g",
      fiber: "5g",
      sodium: "940mg",
    },
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "assets/imgs/Mediterranean Quinoa Bowl.jpeg",
    rating: "4.5",
    reviews: "156",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    prepTime: "20 min",
    cookTime: "35 min",
    servings: "2 people",
    extendedTime: true,
    ingredients: [
      "1 cup cooked quinoa",
      "200g grilled salmon or chickpeas",
      "1/2 cup cherry tomatoes, halved",
      "1/2 cucumber, diced",
      "1/4 cup sweet corn & red cabbage",
      "2 boiled eggs, halved",
      "3 tbsp tahini lemon dressing",
      "Sesame seeds for garnish",
    ],
    instructions: [
      "Rinse quinoa thoroughly and cook in vegetable broth until fluffy.",
      "Season salmon fillets and grill for 4 minutes per side until flaky.",
      "Chop all fresh vegetables into bite-sized pieces.",
      "Whisk tahini, lemon juice, warm water, and garlic until smooth.",
      "Arrange quinoa, veggies, salmon, and boiled eggs in bowls.",
      "Drizzle with tahini dressing and sprinkle sesame seeds.",
    ],
    nutrition: {
      calories: "490 kcal",
      protein: "32g",
      carbs: "46g",
      fat: "20g",
      fiber: "9g",
      sodium: "410mg",
    },
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },
  {
    name: "Creamy Mushroom Risotto",
    description:
      "Velvety Arborio rice slow-cooked with wild mushrooms and Parmesan",
    image: "assets/imgs/Creamy Mushroom Risotto.jpg",
    rating: "4.7",
    reviews: "289",
    difficulty: "Intermediate",
    cuisine: "Italian",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: "3 people",
    extendedTime: false,
    ingredients: [
      "300g Arborio rice",
      "250g sliced cremini mushrooms",
      "1 liter warm vegetable stock",
      "1 small shallot, finely chopped",
      "2 cloves garlic, minced",
      "60g grated Parmesan cheese",
      "2 tbsp butter & olive oil",
      "Fresh thyme leaves",
    ],
    instructions: [
      "Sauté mushrooms in olive oil until golden brown; set half aside for garnish.",
      "Add butter and shallots to the pan, cook until translucent, then stir in rice for 2 minutes.",
      "Add warm stock one ladle at a time, stirring continuously until absorbed.",
      "Continue adding stock for 18-20 minutes until rice is creamy and al dente.",
      "Remove from heat and stir in Parmesan cheese and cold butter.",
      "Top with reserved mushrooms and fresh thyme.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "16g",
      carbs: "72g",
      fat: "21g",
      fiber: "4g",
      sodium: "680mg",
    },
    tips: [
      "Keep the stock hot so it doesn't cool down the cooking rice",
      "Stir frequently to release the rice starches for creaminess",
      "Serve immediately while warm and flowing",
      "Use a mix of wild mushrooms for deeper earthy flavor",
    ],
  },
  {
    name: "Margherita Neapolitan Pizza",
    description:
      "Crispy wood-fired style pizza with San Marzano tomatoes and fresh mozzarella",
    image: "assets/imgs/Margherita Neapolitan Pizza.jpg",
    rating: "4.9",
    reviews: "512",
    difficulty: "Intermediate",
    cuisine: "Italian",
    prepTime: "25 min",
    cookTime: "12 min",
    servings: "2 people",
    extendedTime: false,
    ingredients: [
      "1 ball pizza dough (300g)",
      "1/2 cup crushed San Marzano tomatoes",
      "150g fresh mozzarella di bufala",
      "Fresh sweet basil leaves",
      "2 tbsp extra virgin olive oil",
      "Pinch of sea salt",
      "Semolina flour for dusting",
    ],
    instructions: [
      "Preheat oven to its highest setting (250°C) with a baking stone or tray inside.",
      "Stretch the pizza dough gently by hand on a semolina-dusted surface.",
      "Spread a thin layer of crushed tomatoes seasoned with sea salt.",
      "Tear fresh mozzarella pieces evenly over the sauce.",
      "Bake for 8-12 minutes until the crust is blistered and golden.",
      "Top with fresh basil leaves and drizzle with olive oil before slicing.",
    ],
    nutrition: {
      calories: "610 kcal",
      protein: "26g",
      carbs: "74g",
      fat: "23g",
      fiber: "4g",
      sodium: "780mg",
    },
    tips: [
      "Never use a rolling pin so you keep air bubbles in the crust",
      "Drain fresh mozzarella beforehand to avoid a watery pizza",
      "Add basil after baking so the leaves stay vibrant",
      "Preheat your baking sheet for a crispier bottom",
    ],
  },
  {
    name: "Grilled Ribeye Steak",
    description: "Herb-basted ribeye steak with roasted garlic and asparagus",
    image: "assets/imgs/Grilled Ribeye Steak.jpg",
    rating: "4.8",
    reviews: "390",
    difficulty: "Easy",
    cuisine: "American",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    extendedTime: false,
    ingredients: [
      "2 ribeye steaks (250g each)",
      "3 tbsp unsalted butter",
      "4 cloves garlic, smashed",
      "3 sprigs fresh rosemary",
      "1 bunch asparagus spears",
      "Coarse sea salt & cracked pepper",
      "1 tbsp high-heat vegetable oil",
    ],
    instructions: [
      "Bring steaks to room temperature and pat dry with paper towels.",
      "Season generously with coarse salt and black pepper on both sides.",
      "Sear steaks in a smoking-hot cast-iron skillet for 3-4 minutes per side.",
      "Lower heat, add butter, garlic, and rosemary, and baste steaks for 1 minute.",
      "Transfer steaks to a board to rest for 5 minutes while searing asparagus.",
      "Slice against the grain and spoon pan juices over the top.",
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "48g",
      carbs: "8g",
      fat: "47g",
      fiber: "3g",
      sodium: "590mg",
    },
    tips: [
      "Pat steaks completely dry for a deep brown crust",
      "Always rest steak before cutting so juices stay inside",
      "Use a cast-iron skillet for even heat retention",
      "Baste continuously with foaming herb butter",
    ],
  },

  // --- ORIENTAL / MIDDLE EASTERN RECIPES ---
  {
    name: "Egyptian Koshary",
    description:
      "Egypt's iconic street food with lentils, rice, pasta, and spicy tomato sauce",
    image: "assets/imgs/Egyptian Koshary.jpg",
    rating: "4.9",
    reviews: "640",
    difficulty: "Intermediate",
    cuisine: "Egyptian",
    prepTime: "25 min",
    cookTime: "35 min",
    servings: "4 people",
    extendedTime: true,
    ingredients: [
      "1 cup brown lentils",
      "1 cup Egyptian short-grain rice",
      "1 cup small elbow pasta & vermicelli",
      "1 cup cooked chickpeas",
      "2 large onions, thinly sliced",
      "400g tomato puree with garlic & vinegar",
      "1 tsp cumin & coriander",
      "Garlic vinegar sauce (Dakka)",
    ],
    instructions: [
      "Fry thinly sliced onions in oil until deeply golden and crispy; drain on paper towels.",
      "Boil brown lentils with cumin until tender, then cook rice with toasted vermicelli.",
      "Boil pasta separately until al dente and toss with a spoonful of onion oil.",
      "Simmer tomato sauce with sautéed garlic, vinegar, cumin, and chili.",
      "Layer rice, lentils, and pasta in a serving bowl.",
      "Top with tomato sauce, chickpeas, Dakka, and crispy fried onions.",
    ],
    nutrition: {
      calories: "590 kcal",
      protein: "21g",
      carbs: "98g",
      fat: "12g",
      fiber: "14g",
      sodium: "640mg",
    },
    tips: [
      "Reuse the fragrant onion frying oil to cook the rice and pasta",
      "Slice onions evenly so they crisp up at the same rate",
      "Serve garlic vinegar (Dakka) and hot sauce on the side",
      "Add toasted bread croutons for extra crunch",
    ],
  },
  {
    name: "Chicken Shawarma Wrap",
    description:
      "Spiced marinated chicken thighs with garlic toum and pickles in flatbread",
    image: "assets/imgs/Chicken Shawarma Wrap.jpg",
    rating: "4.8",
    reviews: "530",
    difficulty: "Easy",
    cuisine: "Levantine",
    prepTime: "20 min",
    cookTime: "20 min",
    servings: "3 people",
    extendedTime: false,
    ingredients: [
      "500g boneless chicken thighs, sliced",
      "3 tbsp plain yogurt & lemon juice",
      "1 tbsp shawarma spice blend (cumin, paprika, cardamom)",
      "3 large Saj or pita flatbreads",
      "4 tbsp creamy garlic toum sauce",
      "Pickled turnips and cucumbers",
      "French fries (optional inside wrap)",
    ],
    instructions: [
      "Marinate sliced chicken with yogurt, lemon juice, olive oil, and shawarma spices.",
      "Sear chicken on a hot griddle or skillet until charred and cooked through.",
      "Spread a generous layer of garlic toum across each flatbread.",
      "Layer hot shawarma chicken, pickles, and fries down the center.",
      "Roll tightly and toast the wrap on the skillet until crispy outside.",
      "Slice diagonally and serve with extra toum.",
    ],
    nutrition: {
      calories: "560 kcal",
      protein: "38g",
      carbs: "48g",
      fat: "24g",
      fiber: "4g",
      sodium: "820mg",
    },
    tips: [
      "Use chicken thighs instead of breast for juicier shawarma",
      "Toast the rolled sandwich in pan drippings for street-style flavor",
      "Marinate for at least 30 minutes for deeper spice penetration",
      "Balance the rich garlic sauce with tangy pickled turnips",
    ],
  },
  {
    name: "Lamb Kofta Kebabs",
    description:
      "Chargrilled spiced minced lamb skewers served with tahini and sumac onions",
    image: "assets/imgs/Lamb Kofta Kebabs.jpeg",
    rating: "4.7",
    reviews: "312",
    difficulty: "Easy",
    cuisine: "Middle Eastern",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "4 people",
    extendedTime: false,
    ingredients: [
      "600g minced lamb or beef",
      "1 grated onion (excess water squeezed out)",
      "1/2 cup finely chopped fresh parsley",
      "1 tsp allspice, cumin, and cinnamon",
      "1/2 cup tahini sauce",
      "1 red onion tossed with sumac",
      "Warm pita bread & grilled tomatoes",
    ],
    instructions: [
      "Mix minced meat with squeezed grated onion, parsley, salt, and spices until tacky.",
      "Mold the mixture onto flat metal or soaked wooden skewers.",
      "Grill over medium-high heat for 10-12 minutes, turning occasionally.",
      "Whisk tahini with lemon juice, cold water, and a pinch of salt.",
      "Serve skewers over warm pita bread with sumac onions and grilled tomatoes.",
      "Drizzle with tahini sauce right before eating.",
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "39g",
      carbs: "28g",
      fat: "38g",
      fiber: "4g",
      sodium: "710mg",
    },
    tips: [
      "Squeeze all liquid from grated onion so kofta stays firm on skewers",
      "Wet your hands with cold water while shaping the meat",
      "Chill skewers for 15 minutes before grilling",
      "Serve immediately while juicy off the grill",
    ],
  },
  {
    name: "Chicken Machboos (Kabsa)",
    description:
      "Fragrant spiced basmati rice cooked with golden roasted chicken and nuts",
    image: "assets/imgs/Chicken Machboos (Kabsa).jpeg",
    rating: "4.9",
    reviews: "445",
    difficulty: "Intermediate",
    cuisine: "Gulf / Arabic",
    prepTime: "20 min",
    cookTime: "45 min",
    servings: "4 people",
    extendedTime: true,
    ingredients: [
      "1 whole chicken, cut into 4 pieces",
      "2 cups aged basmati rice, soaked",
      "2 dried limes (Loomi) & 2 cinnamon sticks",
      "4 cardamom pods & 4 cloves",
      "2 tomatoes, grated",
      "1 tbsp Kabsa spice mix",
      "Toasted almonds, cashews, and raisins",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Sauté onions with whole spices and dried limes until golden.",
      "Add chicken pieces and brown on both sides, then stir in grated tomatoes and spices.",
      "Pour in water and simmer chicken for 25 minutes until tender.",
      "Remove chicken to brush with butter and broil in oven until crispy.",
      "Cook soaked basmati rice in the flavorful chicken broth until fluffy.",
      "Plate rice topped with roasted chicken, toasted nuts, and raisins.",
    ],
    nutrition: {
      calories: "670 kcal",
      protein: "41g",
      carbs: "76g",
      fat: "22g",
      fiber: "4g",
      sodium: "750mg",
    },
    tips: [
      "Pierce the dried limes (Loomi) so their tangy citrus flavor infuses the broth",
      "Soak basmati rice for 30 minutes for extra-long fluffy grains",
      "Broil the boiled chicken for 5 minutes for golden crispy skin",
      "Serve alongside spicy tomato Dakous salsa",
    ],
  },
  {
    name: "Crispy Falafel & Hummus Plate",
    description:
      "Herb-packed fava bean and chickpea fritters with creamy hummus",
    image: "assets/imgs/Crispy Falafel & Hummus Plate.jpg",
    rating: "4.7",
    reviews: "380",
    difficulty: "Intermediate",
    cuisine: "Egyptian / Levantine",
    prepTime: "25 min",
    cookTime: "15 min",
    servings: "3 people",
    extendedTime: false,
    ingredients: [
      "2 cups soaked dried fava beans or chickpeas",
      "1 cup fresh cilantro, parsley, and dill",
      "4 cloves garlic & 1 small onion",
      "1 tsp ground coriander & cumin",
      "2 tbsp sesame seeds",
      "1 cup creamy hummus",
      "Fresh tomatoes, cucumbers, and pita",
    ],
    instructions: [
      "Blend soaked (uncooked) beans with herbs, onion, garlic, and spices until coarse.",
      "Rest the mixture in the fridge for 20 minutes and stir in a pinch of baking soda.",
      "Shape into small patties and press sesame seeds onto the surface.",
      "Fry in hot oil at 175°C for 3-4 minutes until deep golden and crunchy.",
      "Swirl hummus onto a platter with a drizzle of olive oil and paprika.",
      "Serve hot falafel alongside hummus, fresh veggies, and warm bread.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "19g",
      carbs: "56g",
      fat: "20g",
      fiber: "12g",
      sodium: "520mg",
    },
    tips: [
      "Never use canned cooked beans or the falafel will fall apart in oil",
      "Don't over-blend into a smooth paste; keep a slightly grainy texture",
      "Coat with sesame seeds right before frying for authentic crunch",
      "Drain on a wire rack instead of paper towels to stay crisp",
    ],
  },
  {
    name: "Molokhia with Roasted Chicken",
    description:
      "Traditional Egyptian jute leaf stew infused with sizzling garlic coriander tasha",
    image: "assets/imgs/Molokhia with Roasted Chicken.jpg",
    rating: "4.8",
    reviews: "295",
    difficulty: "Easy",
    cuisine: "Egyptian",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: "4 people",
    extendedTime: false,
    ingredients: [
      "400g finely minced Molokhia leaves",
      "3 cups rich chicken broth",
      "6 cloves garlic, crushed",
      "1 tbsp ground coriander",
      "2 tbsp ghee or butter",
      "Roasted chicken pieces",
      "2 cups vermicelli white rice",
    ],
    instructions: [
      "Bring seasoned chicken broth to a gentle simmer in a pot.",
      "Whisk in the minced Molokhia leaves until smooth and vibrant green.",
      "Do not let it boil vigorously; keep on very low heat for 5 minutes.",
      "In a small pan, sizzle crushed garlic and ground coriander in ghee until golden.",
      "Pour the sizzling garlic tasha directly over the Molokhia and stir.",
      "Serve hot with vermicelli rice and golden roasted chicken.",
    ],
    nutrition: {
      calories: "510 kcal",
      protein: "35g",
      carbs: "52g",
      fat: "18g",
      fiber: "6g",
      sodium: "690mg",
    },
    tips: [
      "Never cover the pot while Molokhia is hot so the leaves don't sink",
      "Avoid boiling after adding Molokhia to preserve its bright green color",
      "Toast coriander with garlic only until golden so it doesn't turn bitter",
      "Serve with toasted baladi bread for dipping",
    ],
  },

  // --- ASIAN RECIPES ---
  {
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    image: "assets/imgs/Teriyaki Chicken Bowl.jpg",
    rating: "4.7",
    reviews: "367",
    difficulty: "Easy",
    cuisine: "Asian",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "2 people",
    extendedTime: false,
    ingredients: [
      "450g boneless chicken thighs, cubed",
      "2 cups steamed jasmine rice",
      "1/3 cup soy sauce",
      "2 tbsp honey & 1 tbsp brown sugar",
      "1 tsp grated fresh ginger & garlic",
      "1 cup steamed broccoli & edamame",
      "Sliced green onions & sesame seeds",
    ],
    instructions: [
      "Whisk soy sauce, honey, brown sugar, ginger, and garlic in a small bowl.",
      "Sear chicken pieces in a lightly oiled skillet over medium-high heat until browned.",
      "Pour the teriyaki sauce into the skillet and simmer until thick and glossy.",
      "Steam broccoli florets and edamame beans until tender-crisp.",
      "Divide warm jasmine rice into two bowls and top with glazed chicken and veggies.",
      "Garnish with toasted sesame seeds and sliced green onions.",
    ],
    nutrition: {
      calories: "550 kcal",
      protein: "37g",
      carbs: "64g",
      fat: "15g",
      fiber: "5g",
      sodium: "840mg",
    },
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead",
    ],
  },
  {
    name: "Chicken Pad Thai",
    description:
      "Stir-fried rice noodles in tangy tamarind glaze with peanuts and lime",
    image: "assets/imgs/chicken-pad-thai.jpg",
    rating: "4.8",
    reviews: "410",
    difficulty: "Intermediate",
    cuisine: "Thai",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "2 people",
    extendedTime: false,
    ingredients: [
      "200g flat rice noodles",
      "250g sliced chicken breast",
      "2 eggs, lightly beaten",
      "3 tbsp tamarind paste & 2 tbsp fish sauce",
      "2 tbsp palm or brown sugar",
      "1 cup fresh bean sprouts & chives",
      "1/3 cup crushed roasted peanuts",
      "Fresh lime wedges",
    ],
    instructions: [
      "Soak rice noodles in warm water for 20 minutes until pliable, then drain.",
      "Mix tamarind paste, fish sauce, and sugar into a smooth sauce.",
      "Stir-fry chicken in a hot wok until cooked, push aside, and scramble the eggs.",
      "Add drained noodles and Pad Thai sauce; toss continuously for 2-3 minutes.",
      "Fold in bean sprouts and chopped chives just before removing from heat.",
      "Serve topped with crushed peanuts and fresh lime wedges.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "34g",
      carbs: "68g",
      fat: "19g",
      fiber: "4g",
      sodium: "880mg",
    },
    tips: [
      "Have all ingredients prepped by the stove before turning on the wok",
      "Don't boil the noodles; soaking keeps them chewy and prevents mushiness",
      "Squeeze fresh lime juice right before eating to brighten the flavors",
      "Toast peanuts lightly for extra aroma",
    ],
  },
  {
    name: "Beef & Broccoli Stir-Fry",
    description:
      "Tender seared flank steak and crisp broccoli in savory garlic ginger sauce",
    image: "assets/imgs/Beef-and-Broccoli-Stir.jpg",
    rating: "4.6",
    reviews: "334",
    difficulty: "Easy",
    cuisine: "Chinese",
    prepTime: "15 min",
    cookTime: "12 min",
    servings: "3 people",
    extendedTime: false,
    ingredients: [
      "450g flank steak, thinly sliced against grain",
      "3 cups fresh broccoli florets",
      "1/3 cup low-sodium soy sauce",
      "2 tbsp oyster sauce & 1 tsp sesame oil",
      "1 tbsp cornstarch",
      "3 cloves garlic & 1 tsp grated ginger",
      "Steamed white or brown rice",
    ],
    instructions: [
      "Toss sliced beef with 1 tbsp soy sauce and cornstarch for 10 minutes.",
      "Blanch broccoli in boiling water for 1 minute, then drain.",
      "Sear beef in a very hot wok for 2 minutes until browned; remove to a plate.",
      "Sauté garlic and ginger for 30 seconds, then pour in remaining sauce ingredients.",
      "Return beef and broccoli to the wok and toss until coated in glossy sauce.",
      "Serve hot over steamed rice.",
    ],
    nutrition: {
      calories: "470 kcal",
      protein: "39g",
      carbs: "34g",
      fat: "19g",
      fiber: "5g",
      sodium: "790mg",
    },
    tips: [
      "Freeze steak for 15 minutes to make slicing paper-thin much easier",
      "Always slice against the muscle grain for tender bites",
      "Cook in batches so the beef sears instead of steaming",
      "Drizzle toasted sesame oil at the very end for aroma",
    ],
  },
  {
    name: "Butter Chicken (Murgh Makhani)",
    description:
      "Tender tandoori-spiced chicken simmered in rich creamy tomato gravy",
    image: "assets/imgs/Butter Chicken (Murgh Makhani).jpeg",
    rating: "4.9",
    reviews: "590",
    difficulty: "Intermediate",
    cuisine: "Indian",
    prepTime: "25 min",
    cookTime: "30 min",
    servings: "4 people",
    extendedTime: true,
    ingredients: [
      "600g boneless chicken thighs, cubed",
      "1/2 cup plain yogurt & garam masala",
      "400g smooth tomato passata",
      "1/2 cup heavy cream",
      "3 tbsp unsalted butter",
      "1 tbsp ginger-garlic paste",
      "1 tsp Kashmiri chili & fenugreek leaves",
      "Warm garlic naan or basmati rice",
    ],
    instructions: [
      "Marinate chicken in yogurt, ginger-garlic paste, chili, and garam masala.",
      "Pan-sear chicken pieces in butter until lightly charred; set aside.",
      "Simmer tomato passata with spices and remaining butter for 15 minutes.",
      "Stir in heavy cream and crushed dried fenugreek leaves (Kasuri Methi).",
      "Return chicken to the gravy and simmer for 8 minutes until tender.",
      "Swirl extra cream on top and serve with warm garlic naan.",
    ],
    nutrition: {
      calories: "640 kcal",
      protein: "40g",
      carbs: "24g",
      fat: "43g",
      fiber: "4g",
      sodium: "760mg",
    },
    tips: [
      "Crushed dried fenugreek leaves give authentic restaurant aroma",
      "Use Kashmiri chili powder for vibrant red color without extreme heat",
      "Simmer the tomato base gently so the butter emulsifies smoothly",
      "Serve with warm buttered naan to scoop up the sauce",
    ],
  },
  {
    name: "Spicy Tuna Poke Bowl",
    description:
      "Fresh sushi-grade tuna cubes over seasoned rice with avocado and mango",
    image: "assets/imgs/Spicy Tuna Poke Bowl.jpeg",
    rating: "4.8",
    reviews: "275",
    difficulty: "Easy",
    cuisine: "Japanese / Hawaiian",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "2 people",
    extendedTime: false,
    ingredients: [
      "300g sushi-grade ahi tuna, diced",
      "2 cups cooked sushi rice",
      "1 ripe avocado, sliced",
      "1/2 cup diced fresh mango",
      "1/2 cup edamame & sliced cucumber",
      "2 tbsp soy sauce & 1 tsp sesame oil",
      "1 tbsp spicy sriracha mayo",
      "Nori strips & sesame seeds",
    ],
    instructions: [
      "Toss diced tuna gently with soy sauce, sesame oil, and sliced scallions.",
      "Season warm sushi rice with a splash of rice vinegar and let cool slightly.",
      "Divide rice into two wide bowls.",
      "Arrange marinated tuna, avocado slices, mango, cucumber, and edamame neatly.",
      "Drizzle spicy mayo across the top.",
      "Finish with crispy nori strips and toasted sesame seeds.",
    ],
    nutrition: {
      calories: "530 kcal",
      protein: "35g",
      carbs: "58g",
      fat: "17g",
      fiber: "7g",
      sodium: "670mg",
    },
    tips: [
      "Keep tuna chilled until the exact moment of assembly",
      "Cut all toppings into uniform bite-sized cubes",
      "Sweet mango balances the savory soy-marinated fish",
      "Use short-grain sushi rice for the best sticky texture",
    ],
  },
  {
    name: "Korean Beef Bulgogi",
    description:
      "Sweet and savory marinated ribeye beef stir-fried with onions and sesame",
    image: "assets/imgs/Korean Beef Bulgogi.jpg",
    rating: "4.8",
    reviews: "348",
    difficulty: "Easy",
    cuisine: "Korean",
    prepTime: "20 min",
    cookTime: "10 min",
    servings: "3 people",
    extendedTime: false,
    ingredients: [
      "500g thinly sliced ribeye beef",
      "1/4 cup soy sauce & 2 tbsp brown sugar",
      "1/2 grated Asian pear or apple",
      "1 tbsp toasted sesame oil",
      "4 cloves garlic, minced",
      "1 yellow onion & 3 green onions, sliced",
      "Steamed short-grain rice & kimchi",
    ],
    instructions: [
      "Whisk soy sauce, brown sugar, grated pear, sesame oil, and garlic.",
      "Marinate thinly sliced beef and onions in the mixture for 20 minutes.",
      "Heat a cast-iron skillet over high heat and cook beef in a single layer.",
      "Sear for 2-3 minutes per side until caramelized edges form.",
      "Toss in sliced green onions during the final 30 seconds.",
      "Serve over steamed rice with sesame seeds and kimchi.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "36g",
      carbs: "44g",
      fat: "24g",
      fiber: "3g",
      sodium: "780mg",
    },
    tips: [
      "Grated Asian pear naturally tenderizes the beef and adds subtle sweetness",
      "Don't overcrowd the pan so the beef caramelizes nicely",
      "Wrap bites in crisp lettuce leaves with rice and ssamjang",
      "Garnish generously with toasted white sesame seeds",
    ],
  },
  {
    name: "Miso Glazed Salmon",
    description:
      "Caramelized white miso salmon fillets with bok choy and jasmine rice",
    image: "assets/imgs/Miso Glazed Salmon.jpeg",
    rating: "4.9",
    reviews: "318",
    difficulty: "Easy",
    cuisine: "Japanese",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    extendedTime: false,
    ingredients: [
      "2 fresh salmon fillets (180g each)",
      "2 tbsp white miso paste",
      "1 tbsp honey & 1 tbsp soy sauce",
      "1 tsp grated ginger",
      "2 heads baby bok choy, halved",
      "1.5 cups cooked jasmine rice",
      "Sliced scallions & sesame seeds",
    ],
    instructions: [
      "Whisk white miso paste, honey, soy sauce, and grated ginger into a smooth glaze.",
      "Brush the miso glaze generously over the salmon fillets.",
      "Bake or broil at 200°C for 10-12 minutes until caramelized and flaky.",
      "Sauté halved baby bok choy in a splash of sesame oil and water for 3 minutes.",
      "Serve glazed salmon over warm jasmine rice alongside bok choy.",
      "Sprinkle with sesame seeds and scallions.",
    ],
    nutrition: {
      calories: "560 kcal",
      protein: "38g",
      carbs: "46g",
      fat: "24g",
      fiber: "4g",
      sodium: "730mg",
    },
    tips: [
      "Watch closely under the broiler so the honey glaze doesn't burn",
      "Line your baking tray with parchment paper for easy cleanup",
      "White (shiro) miso is milder and sweeter than red miso",
      "Pat salmon dry before brushing on the glaze",
    ],
  },
];

var currentRecipeIndex = 0;

// 2. Render Recipe HTML using ${recipes[index]...}
function displayRecipe(index) {
  var container = document.getElementById("recipeCardContainer");

  // Optional Extended Time Alert Banner (shown if recipe > 45 min)
  var extendedTimeAlert = "";
  if (recipes[index].extendedTime) {
    extendedTimeAlert = `
      <div class="alert alert-danger border-0 border-start border-4 border-danger d-flex align-items-center gap-3 py-2 px-3 mb-3 rounded-3" style="background-color: #fff2f2;">
        <i class="fa-solid fa-triangle-exclamation text-danger fs-5"></i>
        <div>
          <strong class="text-danger d-block small">Extended Preparation Time</strong>
          <span class="text-danger small">This recipe requires more than 45 minutes to prepare. Plan accordingly!</span>
        </div>
      </div>
    `;
  }

  // Build Ingredients HTML
  var ingredientsHTML = "";
  for (var i = 0; i < recipes[index].ingredients.length; i++) {
    ingredientsHTML += `
      <div class="d-flex align-items-center gap-3 mb-2">
        <span class="step-circle">${i + 1}</span>
        <span class="text-dark small">${recipes[index].ingredients[i]}</span>
      </div>
    `;
  }

  // Build Instructions HTML
  var instructionsHTML = "";
  for (var j = 0; j < recipes[index].instructions.length; j++) {
    instructionsHTML += `
      <div class="d-flex align-items-start gap-3 mb-3">
        <span class="instruction-badge">${j + 1}</span>
        <p class="mb-0 text-dark small pt-1">${recipes[index].instructions[j]}</p>
      </div>
    `;
  }

  // Build Chef's Tips HTML
  var tipsHTML = "";
  for (var k = 0; k < recipes[index].tips.length; k++) {
    tipsHTML += `
      <div class="tip-card d-flex align-items-center gap-3 mb-2">
        <i class="fa-solid fa-circle-check fs-5"></i>
        <span class="text-dark small">${recipes[index].tips[k]}</span>
      </div>
    `;
  }

  // Inject Full Card Structure with Fixed Design & Dynamic Data
  container.innerHTML = `
    <div class="row g-0">
      <!-- Left Column: Image + Rating + Time/Servings Overlay -->
      <div class="col-12 col-lg-5 position-relative recipe-image-wrapper">
        <img src="${recipes[index].image}" alt="${recipes[index].name}" />

        <!-- Rating Pill -->
        <div class="position-absolute rating-pill bg-white px-3 py-2 rounded-pill shadow-sm d-flex align-items-center gap-2">
          <i class="fa-solid fa-star text-warning"></i>
          <strong class="text-dark small">${recipes[index].rating}</strong>
          <span class="text-muted small">(${recipes[index].reviews} reviews)</span>
        </div>

        <!-- Bottom Info Box -->
        <div class="stats-overlay-box">
          <div class="row text-center g-0">
            <div class="col-4">
              <i class="fa-solid fa-clock icon-prep fs-5 mb-1 d-block"></i>
              <div class="text-muted" style="font-size: 0.78rem;">Prep Time</div>
              <strong class="text-dark" style="font-size: 0.92rem;">${recipes[index].prepTime}</strong>
            </div>
            <div class="col-4">
              <i class="fa-solid fa-fire-burner icon-cook fs-5 mb-1 d-block"></i>
              <div class="text-muted" style="font-size: 0.78rem;">Cook Time</div>
              <strong class="text-dark" style="font-size: 0.92rem;">${recipes[index].cookTime}</strong>
            </div>
            <div class="col-4">
              <i class="fa-solid fa-users icon-servings fs-5 mb-1 d-block"></i>
              <div class="text-muted" style="font-size: 0.78rem;">Servings</div>
              <strong class="text-dark" style="font-size: 0.92rem;">${recipes[index].servings}</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Details, Tabs, and Try Another Recipe Button -->
      <div class="col-12 col-lg-7 p-4 p-md-5 d-flex flex-column justify-content-between bg-white">
        <div>
          <!-- Badges, Title & Action Icons (Icons sit top-right on mobile, side-by-side on desktop) -->
          <div class="d-flex flex-column-reverse flex-md-row justify-content-between align-items-start gap-2 mb-2">
            <div>
              <div class="d-flex flex-wrap gap-2 mb-2">
                <span class="badge badge-easy rounded-pill px-3 py-1 fw-semibold">${recipes[index].difficulty}</span>
                <span class="badge badge-cuisine rounded-pill px-3 py-1 fw-semibold">${recipes[index].cuisine}</span>
              </div>
              <h2 class="fw-bold text-dark mb-1">${recipes[index].name}</h2>
              <p class="text-muted small mb-3">${recipes[index].description}</p>
            </div>

            <div class="d-flex gap-2 align-self-end align-self-md-start flex-shrink-0">
              <button class="btn action-square-btn rounded-3" title="Bookmark Recipe">
                <i class="fa-solid fa-bookmark"></i>
              </button>
              <button class="btn action-square-btn rounded-3" title="Share Recipe">
                <i class="fa-solid fa-share-nodes"></i>
              </button>
            </div>
          </div>

          <!-- Extended Time Alert (if applicable) -->
          ${extendedTimeAlert}

          <!-- Bootstrap Nav Tabs (Single Row with Truncated Text on Mobile) -->
          <ul class="nav nav-tabs recipe-tabs nav-fill flex-nowrap mb-3" id="recipeTab" role="tablist">
            <li class="nav-item overflow-hidden" role="presentation">
              <button class="nav-link active w-100 text-truncate px-1 px-sm-2" id="ingredients-tab" data-bs-toggle="tab" data-bs-target="#ingredients-pane" type="button" role="tab">
                <i class="fa-solid fa-list-ul me-1"></i> Ingredients
              </button>
            </li>
            <li class="nav-item overflow-hidden" role="presentation">
              <button class="nav-link w-100 text-truncate px-1 px-sm-2" id="instructions-tab" data-bs-toggle="tab" data-bs-target="#instructions-pane" type="button" role="tab">
                <i class="fa-solid fa-book-open me-1"></i> Instructions
              </button>
            </li>
            <li class="nav-item overflow-hidden" role="presentation">
              <button class="nav-link w-100 text-truncate px-1 px-sm-2" id="nutrition-tab" data-bs-toggle="tab" data-bs-target="#nutrition-pane" type="button" role="tab">
                <i class="fa-solid fa-chart-pie me-1"></i> Nutrition
              </button>
            </li>
            <li class="nav-item overflow-hidden" role="presentation">
              <button class="nav-link w-100 text-truncate px-1 px-sm-2" id="tips-tab" data-bs-toggle="tab" data-bs-target="#tips-pane" type="button" role="tab">
                <i class="fa-solid fa-lightbulb me-1"></i> Chef's Tips
              </button>
            </li>
          </ul>

          <!-- Tab Panes -->
          <div class="tab-content tab-scroll-area" id="recipeTabContent">
            <!-- 1. Ingredients Pane -->
            <div class="tab-pane fade show active" id="ingredients-pane" role="tabpanel">
              <div class="ingredients-box">
                ${ingredientsHTML}
              </div>
            </div>

            <!-- 2. Instructions Pane -->
            <div class="tab-pane fade" id="instructions-pane" role="tabpanel">
              <div class="pt-1">
                ${instructionsHTML}
              </div>
            </div>

            <!-- 3. Nutrition Pane -->
            <div class="tab-pane fade" id="nutrition-pane" role="tabpanel">
              <div class="row g-3 pt-1">
                <div class="col-12 col-sm-6">
                  <div class="nutrition-card d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center gap-2">
                      <span class="nutri-icon bg-danger-subtle text-danger"><i class="fa-solid fa-fire"></i></span>
                      <span class="text-secondary small fw-semibold">Calories</span>
                    </div>
                    <strong class="text-dark">${recipes[index].nutrition.calories}</strong>
                  </div>
                </div>
                <div class="col-12 col-sm-6">
                  <div class="nutrition-card d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center gap-2">
                      <span class="nutri-icon bg-primary-subtle text-primary"><i class="fa-solid fa-dumbbell"></i></span>
                      <span class="text-secondary small fw-semibold">Protein</span>
                    </div>
                    <strong class="text-dark">${recipes[index].nutrition.protein}</strong>
                  </div>
                </div>
                <div class="col-12 col-sm-6">
                  <div class="nutrition-card d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center gap-2">
                      <span class="nutri-icon bg-warning-subtle text-warning"><i class="fa-solid fa-wheat-awn"></i></span>
                      <span class="text-secondary small fw-semibold">Carbohydrates</span>
                    </div>
                    <strong class="text-dark">${recipes[index].nutrition.carbs}</strong>
                  </div>
                </div>
                <div class="col-12 col-sm-6">
                  <div class="nutrition-card d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center gap-2">
                      <span class="nutri-icon bg-danger-subtle text-danger"><i class="fa-solid fa-droplet"></i></span>
                      <span class="text-secondary small fw-semibold">Fat</span>
                    </div>
                    <strong class="text-dark">${recipes[index].nutrition.fat}</strong>
                  </div>
                </div>
                <div class="col-12 col-sm-6">
                  <div class="nutrition-card d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center gap-2">
                      <span class="nutri-icon bg-success-subtle text-success"><i class="fa-solid fa-seedling"></i></span>
                      <span class="text-secondary small fw-semibold">Fiber</span>
                    </div>
                    <strong class="text-dark">${recipes[index].nutrition.fiber}</strong>
                  </div>
                </div>
                <div class="col-12 col-sm-6">
                  <div class="nutrition-card d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center gap-2">
                      <span class="nutri-icon bg-info-subtle text-info"><i class="fa-solid fa-cube"></i></span>
                      <span class="text-secondary small fw-semibold">Sodium</span>
                    </div>
                    <strong class="text-dark">${recipes[index].nutrition.sodium}</strong>
                  </div>
                </div>
              </div>
            </div>

            <!-- 4. Chef's Tips Pane -->
            <div class="tab-pane fade" id="tips-pane" role="tabpanel">
              <div class="pt-1">
                ${tipsHTML}
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Action Button -->
        <div class="pt-3 mt-4 border-top">
          <button onclick="getRandomRecipe()" type="button" class="btn btn-try-recipe">
            <i class="fa-solid fa-rotate me-2"></i> Try Another Recipe
          </button>
        </div>
      </div>
    </div>
  `;
}

// 3. Random Generator Function with while loop + Math.floor(Math.random())
function getRandomRecipe() {
  var randomIndex = Math.floor(Math.random() * recipes.length);

  // While loop ensures the new recipe is never the same as the currently displayed one
  while (randomIndex === currentRecipeIndex) {
    randomIndex = Math.floor(Math.random() * recipes.length);
  }

  currentRecipeIndex = randomIndex;
  displayRecipe(currentRecipeIndex);

  // Smooth scroll to top after loading the new recipe
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Display initial recipe (index 0: Shrimp Scampi) on page load
displayRecipe(0);