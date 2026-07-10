/**
 * KOMMERCIAL ENGINES — product catalog data.
 * Edit this array to add, remove or reprice engines. Every field is used
 * somewhere in the UI (grid, filters, WhatsApp enquiry message), so keep
 * the shape consistent when you add a new entry.
 *
 * fuel: "diesel" | "petrol"
 * transmission: "Manual" | "Automatic"
 * category: "hatchback" | "saloon" | "commercial" | "pickup"
 * popular: shown in the homepage featured strip
 */
const KE_PRODUCTS = [
  {
    id: "hiace-25-d4d",
    make: "Toyota",
    name: "Toyota Hiace 2.5 D4D",
    code: "2KD-FTV",
    fuel: "diesel",
    transmission: "Manual",
    category: "commercial",
    price: 18500,
    mileage: "78,000 km",
    popular: true,
  },
  {
    id: "hiace-25-hilux",
    make: "Toyota",
    name: "Toyota Hilux 2.5 D4D",
    code: "2KD-FTV",
    fuel: "diesel",
    transmission: "Manual",
    category: "pickup",
    price: 17200,
    mileage: "91,000 km",
    popular: false,
  },
  {
    id: "i10-12",
    make: "Hyundai",
    name: "Hyundai i10 1.2",
    code: "G4LA",
    fuel: "petrol",
    transmission: "Manual",
    category: "hatchback",
    price: 9800,
    mileage: "64,000 km",
    popular: true,
  },
  {
    id: "elantra-18",
    make: "Hyundai",
    name: "Hyundai Elantra 1.8",
    code: "G4NB",
    fuel: "petrol",
    transmission: "Automatic",
    category: "saloon",
    price: 12600,
    mileage: "70,000 km",
    popular: false,
  },
  {
    id: "spark-10",
    make: "Chevrolet",
    name: "Chevrolet Spark 1.0",
    code: "B10D1",
    fuel: "petrol",
    transmission: "Manual",
    category: "hatchback",
    price: 7500,
    mileage: "58,000 km",
    popular: true,
  },
  {
    id: "yaris-13",
    make: "Toyota",
    name: "Toyota Yaris 1.3",
    code: "1NR-FE",
    fuel: "petrol",
    transmission: "Manual",
    category: "hatchback",
    price: 11200,
    mileage: "66,000 km",
    popular: true,
  },
  {
    id: "corolla-18",
    make: "Toyota",
    name: "Toyota Corolla 1.8",
    code: "2ZR-FE",
    fuel: "petrol",
    transmission: "Automatic",
    category: "saloon",
    price: 13900,
    mileage: "72,000 km",
    popular: false,
  },
  {
    id: "vitz-10",
    make: "Toyota",
    name: "Toyota Vitz 1.0",
    code: "1KR-FE",
    fuel: "petrol",
    transmission: "Manual",
    category: "hatchback",
    price: 9200,
    mileage: "61,000 km",
    popular: false,
  },
  {
    id: "matiz-08",
    make: "Daewoo",
    name: "Daewoo Matiz 0.8",
    code: "F8CV",
    fuel: "petrol",
    transmission: "Manual",
    category: "hatchback",
    price: 6500,
    mileage: "55,000 km",
    popular: true,
  },
  {
    id: "picanto-10",
    make: "Kia",
    name: "Kia Picanto 1.0",
    code: "G3LA",
    fuel: "petrol",
    transmission: "Manual",
    category: "hatchback",
    price: 8200,
    mileage: "60,000 km",
    popular: true,
  },
  {
    id: "rio-14",
    make: "Kia",
    name: "Kia Rio 1.4",
    code: "G4FA",
    fuel: "petrol",
    transmission: "Manual",
    category: "saloon",
    price: 8900,
    mileage: "63,000 km",
    popular: false,
  },
  {
    id: "almera-15",
    make: "Nissan",
    name: "Nissan Almera 1.5",
    code: "HR15DE",
    fuel: "petrol",
    transmission: "Manual",
    category: "saloon",
    price: 10400,
    mileage: "69,000 km",
    popular: false,
  },
];

const KE_MAKES = [...new Set(KE_PRODUCTS.map((p) => p.make))].sort();

function keFormatGHS(amount) {
  return "GHS " + amount.toLocaleString("en-GH");
}

function keWaLink(message) {
  const phone = "233247999079"; // 024 799 9079 in international format, no + or leading 0
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function keEnquiryMessage(product) {
  return `Hi Kommercial Engines, I'd like to enquire about the ${product.name} (${product.code}, ${product.fuel}, ${product.transmission}) listed at ${keFormatGHS(product.price)}. Is it still available?`;
}
