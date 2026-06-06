// Seed data script for Astra app
// Usage: node seed-data.js
// Make sure to set SUPABASE_URL and SUPABASE_ANON_KEY in .env

require('dotenv').config();
const supabase = require('./src/configs/supabase');

const SAMPLE_PRODUCTS = [
    {
        name: "Astra Air Max Elite",
        price: 8999,
        category: "shoe",
        brand: "Astra",
        color: "Black",
        size: "10",
        description: "Premium running shoes with advanced cushioning and support",
        stock_quantity: 50,
        rating: 4.8,
        reviews_count: 125
    },
    {
        name: "Astra Urban Runner",
        price: 7499,
        category: "shoe",
        brand: "Astra",
        color: "White",
        size: "9",
        description: "Lightweight urban shoes for everyday comfort",
        stock_quantity: 35,
        rating: 4.5,
        reviews_count: 89
    },
    {
        name: "Astra Pro Basketball",
        price: 9999,
        category: "shoe",
        brand: "Astra",
        color: "Red",
        size: "11",
        description: "Professional basketball shoes with ankle support",
        stock_quantity: 25,
        rating: 4.9,
        reviews_count: 156
    },
    {
        name: "Astra Classic T-Shirt",
        price: 1299,
        category: "cloth",
        brand: "Astra",
        color: "Navy",
        size: "M",
        description: "High-quality classic cotton t-shirt",
        stock_quantity: 100,
        rating: 4.3,
        reviews_count: 234
    },
    {
        name: "Astra Performance Hoodie",
        price: 2999,
        category: "cloth",
        brand: "Astra",
        color: "Gray",
        size: "L",
        description: "Comfortable hoodie with modern design",
        stock_quantity: 45,
        rating: 4.6,
        reviews_count: 142
    },
    {
        name: "Astra Denim Jeans",
        price: 3499,
        category: "cloth",
        brand: "Astra",
        color: "Blue",
        size: "32",
        description: "Premium denim jeans with perfect fit",
        stock_quantity: 60,
        rating: 4.4,
        reviews_count: 198
    },
    {
        name: "Astra Sports Cap",
        price: 799,
        category: "accessory",
        brand: "Astra",
        color: "Black",
        description: "Stylish sports cap for all occasions",
        stock_quantity: 120,
        rating: 4.2,
        reviews_count: 67
    },
    {
        name: "Astra Gym Bag",
        price: 2499,
        category: "accessory",
        brand: "Astra",
        color: "Black",
        description: "Durable gym bag with multiple compartments",
        stock_quantity: 40,
        rating: 4.7,
        reviews_count: 103
    }
];

const SAMPLE_LANDING_PAGES = [
    {
        section_name: "hero",
        title: "Welcome to Astra",
        description: "Discover premium products crafted for excellence. Explore our collection of shoes, clothing, and accessories designed for your lifestyle.",
        background_color: "#667eea",
        text_color: "#ffffff",
        button_text: "Shop Now",
        button_link: "/store",
        display_order: 1,
        is_active: true
    },
    {
        section_name: "featured",
        title: "Featured Collection",
        description: "Check out our latest and most popular items. These products have been handpicked to match your style and needs.",
        background_color: "#ffffff",
        text_color: "#000000",
        button_text: "View Collection",
        button_link: "/store",
        display_order: 2,
        is_active: true
    },
    {
        section_name: "sale",
        title: "Special Offers",
        description: "Limited time offers on selected items. Don't miss out on amazing discounts and deals.",
        background_color: "#f7f7f7",
        text_color: "#000000",
        button_text: "Shop Sale",
        button_link: "/store",
        display_order: 3,
        is_active: true
    }
];

async function seedData() {
    try {
        console.log("🌱 Starting data seeding...\n");

        // Check if products already exist
        const { data: existingProducts, error: checkError } = await supabase
            .from('products')
            .select('id')
            .limit(1);

        if (checkError) {
            console.error("❌ Error checking existing products:", checkError.message);
            return;
        }

        if (existingProducts && existingProducts.length > 0) {
            console.log("✅ Products already exist in database. Skipping...\n");
        } else {
            // Insert sample products
            console.log("📦 Inserting sample products...");
            const { data: productsData, error: productsError } = await supabase
                .from('products')
                .insert(SAMPLE_PRODUCTS)
                .select();

            if (productsError) {
                console.error("❌ Error inserting products:", productsError.message);
                return;
            }
            console.log(`✅ Inserted ${productsData.length} products\n`);
        }

        // Check if landing pages already exist
        const { data: existingLanding, error: checkLandingError } = await supabase
            .from('landing_pages')
            .select('id')
            .limit(1);

        if (checkLandingError) {
            console.error("❌ Error checking existing landing pages:", checkLandingError.message);
            return;
        }

        if (existingLanding && existingLanding.length > 0) {
            console.log("✅ Landing pages already exist in database. Skipping...\n");
        } else {
            // Insert sample landing pages
            console.log("🏠 Inserting landing page sections...");
            const { data: landingData, error: landingError } = await supabase
                .from('landing_pages')
                .insert(SAMPLE_LANDING_PAGES)
                .select();

            if (landingError) {
                console.error("❌ Error inserting landing pages:", landingError.message);
                return;
            }
            console.log(`✅ Inserted ${landingData.length} landing page sections\n`);
        }

        console.log("✨ Data seeding completed successfully!\n");
        console.log("📊 Database Summary:");
        const { data: productsCount } = await supabase.from('products').select('id');
        const { data: landingCount } = await supabase.from('landing_pages').select('id');
        console.log(`   - Products: ${productsCount?.length || 0}`);
        console.log(`   - Landing Sections: ${landingCount?.length || 0}`);

    } catch (error) {
        console.error("❌ Unexpected error during seeding:", error.message);
    }
}

// Run the seeding
seedData();
