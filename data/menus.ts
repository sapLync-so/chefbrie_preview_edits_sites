export type MenuItem = {
  name: string;
  price: string;
  tags?: string;
  note?: string;
};

export type MenuSection = {
  id: string;
  title: string;
  items: MenuItem[];
  footerNote?: string;
};

/** Legacy structure — weekly menus now live on Hotplate only. */
export const mealPrepMenu = {
  title: "Weekly Meal Prep Menu",
  serviceNote:
    "Menus rotate each week on Hotplate. Complete the meal prep intake form once, then order through the Hotplate storefront.",
  weeks: [] as const,
  pickup: {
    heading: "Pick Up Days",
    locations: [
      { day: "Sunday", place: "Langhorne, PA" },
      { day: "Monday", place: "Princeton, New Jersey" },
    ],
    phone: "609-213-4778",
    email: "chefbrie.01@gmail.com",
    instagram: "bellavita_015",
  },
};

export const cateringMenu = {
  title: "Catering Menu 2027",
  legend: "V = Vegan | GFO = Gluten Free option available (add $3pp)",
  headerNote:
    "All food prices are per person. Delivery, setup, equipment, disposables, staffing and tax are additional. Drop-off catering: $1,000 food minimum. Full-service catering: $2,000 food minimum.",
  pdfHref: "/menus/catering-menu-2027.pdf",
  sections: [
    {
      id: "appetizer",
      title: "Appetizers & Salads",
      items: [
        { name: "Marinated Kale, Brussels & Apple Salad", price: "$4pp" },
        { name: "Caesar Wedge Salad", price: "$4pp" },
        { name: "Classic, Jerk Shroom, or Curry Hummus", price: "$4pp" },
        {
          name: "Crispy Chicken / Crispy Tofu (V, GFO)",
          price: "$5pp",
          note: "Plain, Hot Curry, or Jerk Tso",
        },
        {
          name: "Jamaican Patties",
          price: "$5pp",
          note: "Garlic Beef, Jerk Chicken, or Lentil & Shroom (V)",
        },
        { name: "Codfish Fritters", price: "$5pp" },
        { name: "Jamaican Bun Grilled Cheese", price: "$5pp" },
        { name: "Potato Pancakes", price: "$6pp" },
        { name: 'Vegan "Calamari" (V, GFO)', price: "$6pp" },
        { name: "Scallop & Plantain Purée", price: "$12pp" },
      ],
    },
    {
      id: "soups",
      title: "Soups",
      items: [
        { name: "Curried Tomato Soup (V)", price: "$4pp" },
        { name: "Corn Soup", price: "$4pp" },
        { name: "Butternut Squash Soup", price: "$4pp" },
        { name: "Chicken Lentil Soup", price: "$5pp" },
        { name: "Jerk Chicken Soup", price: "$5pp" },
        {
          name: "Seafood Gumbo",
          price: "$12pp",
          note: "Crab, shrimp & sausage",
        },
      ],
    },
    {
      id: "charcuterie",
      title: "Charcuterie & Grazing Tables",
      items: [
        {
          name: "Classic Board",
          price: "$25pp",
          note:
            "Artisan cheeses, cured meats, fresh fruits, seasonal accompaniments, crackers, nuts and house-made dips.",
        },
        {
          name: "Grazing Table",
          price: "Custom pricing",
          note: "Mix of appetizers and charcuterie options.",
        },
      ],
    },
    {
      id: "entrees",
      title: "Entrées",
      items: [
        { name: "Cauliflower Steak (V, GFO)", price: "$12pp", note: "Roasted or fried" },
        { name: "Curry Chickpea Stew (V)", price: "$12pp" },
        { name: "Chicken / Shroom Brown Stew (V)", price: "$15pp" },
        { name: 'Fried "Chicken" (V, GFO)', price: "$15pp" },
        { name: 'Jerk "Salmon" (V)', price: "$18pp" },
        { name: "Plantain Lasagna", price: "$20pp" },
        {
          name: "Chicken Roulade",
          price: "$20pp",
          note: "With fried shrimp & green seasoning chimichurri",
        },
        { name: "Pan-Seared Salmon & Beurre Blanc", price: "$22pp" },
        { name: 'Oxtail / "Oxtail" (V)', price: "$30pp" },
        { name: "12 oz Ribeye", price: "$40pp" },
        { name: "Lamb Chops", price: "$40pp" },
      ],
    },
    {
      id: "sides",
      title: "Sides",
      footerNote: "$8 per person · That Mac and Rasta Pasta +$3pp",
      items: [
        { name: "Cider Greens", price: "" },
        { name: "Fried Cabbage", price: "" },
        { name: "Rice & Peas", price: "" },
        { name: "Coconut Rice", price: "" },
        { name: "Fried Plantain", price: "" },
        { name: "Sweet Potato Salad (cold)", price: "" },
        { name: "That Mac (Mac & Cheese)", price: "" },
        { name: "Rasta Pasta", price: "" },
      ],
    },
    {
      id: "dessert",
      title: "Desserts",
      items: [
        { name: "Marinated Fruit Skewers", price: "$4pp" },
        { name: "Plantain S'mores", price: "$4pp" },
        {
          name: "Bread Pudding",
          price: "$6pp",
          note: "Classic, sweet potato or bananas Foster",
        },
      ],
    },
    {
      id: "services",
      title: "Additional Services & Equipment",
      items: [
        { name: "Disposable Plates, Napkins & Utensils", price: "$20+" },
        { name: "On-Site Staffing", price: "$35/hr per staff" },
        { name: "Disposable Wire Chafers & Sternos", price: "$75+" },
        { name: "Buffet Setup (including arranging chafers and food)", price: "$100+" },
        { name: "Premium Chafing Equipment Rental", price: "$150+" },
        { name: "Delivery / drop-off only (no buffet setup)", price: "TBD" },
      ],
    },
  ] satisfies MenuSection[],
  customItemsNote:
    "Custom items and additional selections are available upon request and can be priced accordingly.",
  minimumsNote:
    "Drop-off catering requires a $1,000 food minimum; full-service catering requires a $2,000 food minimum. Minimums apply to food purchases only.",
};

export const brunchMenu = {
  title: "Brunch Catering Menu 2027",
  legend: cateringMenu.legend,
  headerNote:
    "All food prices are per person. Delivery, equipment, setup, staffing and applicable tax are additional. Drop-off brunch catering: $750 food minimum. Full-service brunch catering: $1,500 food minimum.",
  pdfHref: "/menus/brunch-menu-2027.pdf",
  sections: [
    {
      id: "eggs",
      title: "Eggs & Breakfast Sandwiches",
      items: [
        { name: "Fluffy Scrambled Eggs (add cheddar cheese +$1)", price: "$4pp" },
        { name: "Caramelized Onion, Mushroom, Spinach & Cheddar Frittata", price: "$9pp" },
        { name: "Turkey Sausage, Peppers, Onion & Mozzarella Frittata", price: "$9pp" },
        { name: "Egg & Cheese Croissant", price: "$8pp" },
        { name: "Beef Bacon, Egg & Cheese Croissant", price: "$11pp" },
      ],
    },
    {
      id: "jamaican-breakfast",
      title: "Jamaican Breakfast",
      items: [
        {
          name: "Traditional Jamaican Breakfast",
          price: "$25pp",
          note:
            "Ackee & saltfish, sweet fried plantains, Jamaican fried dumplings, fresh avocado and pico de gallo",
        },
      ],
    },
    {
      id: "sweet",
      title: "Sweet Things",
      items: [
        { name: "Vanilla Brioche French Toast (served with maple syrup)", price: "$7pp" },
        { name: "Belgian Waffles (served with maple syrup)", price: "$9pp" },
        { name: "Fresh Seasonal Berries", price: "+$3pp", note: "Sweet enhancement" },
        { name: "Mixed Berry Compote", price: "+$2pp", note: "Sweet enhancement" },
        { name: "Caramelized Bananas", price: "+$2pp", note: "Sweet enhancement" },
        { name: "Apple Pie Compote", price: "+$2pp", note: "Sweet enhancement" },
        { name: "Whipped Cream", price: "+$1pp", note: "Sweet enhancement" },
      ],
    },
    {
      id: "bowls",
      title: "Breakfast Bowls",
      items: [
        { name: "Mixed Berry Yogurt Parfait", price: "$7pp" },
        { name: "Oatmeal Bar (mixed nuts, cinnamon sugar, and honey)", price: "$7pp" },
        { name: "Jamaican Cornmeal Porridge", price: "$6pp" },
      ],
    },
    {
      id: "brunch-proteins",
      title: "Brunch Proteins",
      items: [
        { name: "Turkey Bacon", price: "$7pp" },
        { name: "Beef Bacon", price: "$7pp" },
        { name: "Chicken Sausage", price: "$7pp" },
        { name: "Crispy Boneless Chicken (plain or Jerk Tso)", price: "$8pp" },
        { name: "Butter Chimichurri Shrimp", price: "$10pp" },
        { name: "Garlic Beef Patties", price: "$6pp" },
        { name: "Lentil & Shroom Patties", price: "$6pp" },
      ],
    },
    {
      id: "brunch-sides",
      title: "Brunch Sides",
      items: [
        { name: "Seasonal Fresh Fruit", price: "$5pp" },
        { name: "Rosemary Roasted Breakfast Potatoes", price: "$6pp" },
        { name: "Mascarpone Grits", price: "$6pp" },
        { name: "Roasted Sweet Potato Hash", price: "$6pp" },
        { name: "Breakfast Pantry (bagels, danishes, muffins and cream cheese)", price: "$7pp" },
      ],
    },
    {
      id: "brunch-services",
      title: "Additional Services & Equipment",
      items: [
        { name: "Disposable Plates, Napkins & Utensils", price: "$20+" },
        { name: "On-Site Staffing", price: "$35/hr per staff member" },
        { name: "Disposable Wire Chafers & Sternos", price: "$75+" },
        { name: "Buffet Setup (including arranging chafers and food)", price: "$100+" },
        { name: "Premium Chafing Equipment Rental", price: "$150+" },
        { name: "Delivery / drop-off only (no buffet setup)", price: "TBD" },
      ],
    },
  ] satisfies MenuSection[],
  minimumsNote:
    "Drop-off brunch catering requires a $750 food minimum; full-service brunch catering requires a $1,500 food minimum.",
};