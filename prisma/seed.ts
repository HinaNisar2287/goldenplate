
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const menuItems = [
  // Existing dishes
  {
    name: "Classic Beef Burger",
    description: "Juicy beef patty with fresh lettuce, cheese and special sauce.",
    price: 1250,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    available: true,
  },
  {
    name: "Chicken Alfredo Pasta",
    description: "Creamy Alfredo sauce with grilled chicken and parmesan.",
    price: 1450,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800",
    available: true,
  },
  {
    name: "Grilled Chicken Steak",
    description: "Grilled chicken served with vegetables and savory sauce.",
    price: 1850,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800",
    available: true,
  },
  {
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a rich chocolate center.",
    price: 750,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
    available: true,
  },
  {
    name: "Fresh Lemon Mojito",
    description: "Refreshing mint, lemon and sparkling drink.",
    price: 450,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=800",
    available: true,
  },

  // New dishes
  {
    name: "Zinger Chicken Burger",
    description: "Crispy chicken fillet with fresh lettuce and creamy sauce.",
    price: 950,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800",
    available: true,
  },
  {
    name: "Double Cheese Burger",
    description: "Double beef patties with melted cheese and special sauce.",
    price: 1550,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=800",
    available: true,
  },
  {
    name: "Pepperoni Pizza",
    description: "Classic pizza topped with mozzarella and pepperoni.",
    price: 1800,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800",
    available: true,
  },
  {
    name: "Chicken Tikka Pizza",
    description: "Chicken tikka, bell peppers and melted mozzarella.",
    price: 1650,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=800",
    available: true,
  },
  {
    name: "Chicken Fettuccine",
    description: "Creamy chicken pasta seasoned with herbs.",
    price: 1350,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
    available: true,
  },
  {
    name: "Spaghetti Bolognese",
    description: "Spaghetti served with rich tomato and meat sauce.",
    price: 1400,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800",
    available: true,
  },
  {
    name: "Chicken Biryani",
    description: "Aromatic basmati rice cooked with flavorful chicken spices.",
    price: 550,
    category: "Pakistani",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=800",
    available: true,
  },
  {
    name: "Chicken Karahi",
    description: "Traditional chicken karahi cooked with tomatoes and spices.",
    price: 1650,
    category: "Pakistani",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
    available: true,
  },
  {
    name: "Beef Seekh Kebab",
    description: "Grilled beef kebabs served with mint chutney.",
    price: 1100,
    category: "BBQ",
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800",
    available: true,
  },
  {
    name: "Chicken Malai Boti",
    description: "Creamy marinated chicken pieces grilled to perfection.",
    price: 1250,
    category: "BBQ",
    image: "https://images.unsplash.com/photo-1532634896-26909d0d4b3b?w=800",
    available: true,
  },
  {
    name: "Loaded French Fries",
    description: "Crispy fries topped with cheese and special sauce.",
    price: 650,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800",
    available: true,
  },
  {
    name: "Brownie with Ice Cream",
    description: "Warm chocolate brownie served with vanilla ice cream.",
    price: 850,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=800",
    available: true,
  },
  {
    name: "New York Cheesecake",
    description: "Classic creamy cheesecake with a buttery biscuit base.",
    price: 700,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
    available: true,
  },
  {
    name: "Strawberry Milkshake",
    description: "Fresh strawberry blended into a creamy milkshake.",
    price: 550,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",
    available: true,
  },
  {
    name: "Mint Margarita",
    description: "Refreshing mint and lime drink.",
    price: 450,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=800",
    available: true,
  },
];

async function main() {
  for (const item of menuItems) {
    const existingItem = await prisma.menuItem.findFirst({
      where: { name: item.name },
    });

    if (existingItem) {
      await prisma.menuItem.update({
        where: { id: existingItem.id },
        data: item,
      });
    } else {
      await prisma.menuItem.create({
        data: item,
      });
    }
  }

  console.log("All 20 GoldenPlate menu items saved successfully!");
}

main()
  .catch((error) => {
    console.error("Seeding error:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
