const products = [{
    "id": "01K6EQZ97XFPFFEBX9ZSJPF6A4",
    "name": "Personalized Keychain",
    "price": 10.99,
    "category": "Accessories",
    "stock": 61
}, {
    "id": "01K6EQZ98Y05Q7ZPCJVRVVK34D",
    "name": "Peanut Butter Cookies",
    "price": 3.49,
    "category": "Food - Bakery",
    "stock": 69
}, {
    "id": "01K6EQZ98Y57RWVGMGX6C1REH4",
    "name": "Cranberry Almond Biscotti",
    "price": 4.19,
    "category": "Food - Bakery",
    "stock": 90
}, {
    "id": "01K6EQZ98ZRY06RJBH5E1DHW49",
    "name": "Chocolate Chip Cliff Bars",
    "price": 2.49,
    "category": "Food - Snacks",
    "stock": 7
}, {
    "id": "01K6EQZ98Z76Y2XWG62DB1HEES",
    "name": "Hair Dryer",
    "price": 39.99,
    "category": "Beauty",
    "stock": 80
}, {
    "id": "01K6EQZ990HHS9NNM8DWH7AAC0",
    "name": "Ready-to-Eat Chili",
    "price": 2.99,
    "category": "Food - Soups",
    "stock": 87
}, {
    "id": "01K6EQZ9910Z3WFZ57QK97WTVK",
    "name": "Dog Collar",
    "price": 15.99,
    "category": "Pets",
    "stock": 83
}, {
    "id": "01K6EQZ991W2S5S4KJTMDHJCVK",
    "name": "Vegan chocolate chip cookies",
    "price": 4.79,
    "category": "Food - Bakery",
    "stock": 41
}, {
    "id": "01K6EQZ992HYGXNNNMQQYJKMGJ",
    "name": "Garlic and Herb Cream Cheese",
    "price": 3.49,
    "category": "Food - Dairy",
    "stock": 37
}, {
    "id": "01K6EQZ992GVAEPYEQVF35NRQS",
    "name": "Italian Breadsticks",
    "price": 2.49,
    "category": "Food - Bakery",
    "stock": 4
}, {
    "id": "01K6EQZ9933M3NKZCFSGDPT19R",
    "name": "Magnetic Screen Door",
    "price": 24.99,
    "category": "Outdoor",
    "stock": 96
}, {
    "id": "01K6EQZ993VHK0JWSNGWQY6AT6",
    "name": "Quinoa",
    "price": 4.49,
    "category": "Food - Grains",
    "stock": 89
}, {
    "id": "01K6EQZ994NZWTNTVHJVRP9A0X",
    "name": "Homemade Salsa",
    "price": 3.79,
    "category": "Food - Condiments",
    "stock": 30
}, {
    "id": "01K6EQZ99482QF94JM5SQ3QQNN",
    "name": "Vegan Mac & Cheese",
    "price": 8.99,
    "category": "Food - Frozen",
    "stock": 79
}, {
    "id": "01K6EQZ995VQ32YTY32HC5GGJE",
    "name": "Vanilla Bean Greek Yogurt",
    "price": 1.99,
    "category": "Food - Dairy",
    "stock": 12
}, {
    "id": "01K6EQZ995XN9JJWCZT73439KR",
    "name": "Maple Pecan Oatmeal Cookies",
    "price": 3.99,
    "category": "Food - Bakery",
    "stock": 39
}, {
    "id": "01K6EQZ9963257RNTMH997FHW3",
    "name": "Premium Flashlight",
    "price": 19.99,
    "category": "Outdoor",
    "stock": 34
}, {
    "id": "01K6EQZ996ACFAB6YNNCRYTFSX",
    "name": "Customizable Name Plate",
    "price": 19.99,
    "category": "Office",
    "stock": 29
}, {
    "id": "01K6EQZ99718MYDSQH6XEBKPTS",
    "name": "Sculpting Kit",
    "price": 25.99,
    "category": "Art Supplies",
    "stock": 36
}, {
    "id": "01K6EQZ997C59CGWDXT24AAK7G",
    "name": "Mechanical Keyboard",
    "price": 99.99,
    "category": "Computers",
    "stock": 31
}, {
    "id": "01K6EQZ998TW6MPSAY3Q11SEAG",
    "name": "Peach Halves (canned)",
    "price": 2.49,
    "category": "Food - Canned Goods",
    "stock": 48
}, {
    "id": "01K6EQZ999PRN8GF91YEVXD20X",
    "name": "Smartphone Stand",
    "price": 15.49,
    "category": "Accessories",
    "stock": 43
}, {
    "id": "01K6EQZ9995T9R3HW98D61HAVC",
    "name": "Adjustable Kitchen Broom Stand",
    "price": 14.99,
    "category": "Home",
    "stock": 71
}, {
    "id": "01K6EQZ99A3332FK16QSXTHP7B",
    "name": "Cauliflower Pizza Crust",
    "price": 5.99,
    "category": "Food - Frozen Foods",
    "stock": 5
}, {
    "id": "01K6EQZ99AXBFNBTYKAQNFWA7A",
    "name": "Chipotle Seasoning Blend",
    "price": 2.49,
    "category": "Food - Spices",
    "stock": 5
}, {
    "id": "01K6EQZ99A6FAQN5TRXYFX9DWP",
    "name": "Chocolate Coconut Granola",
    "price": 3.79,
    "category": "Food - Cereals",
    "stock": 37
}, {
    "id": "01K6EQZ99B8RM7P1MBNF58HQJ4",
    "name": "Mini Hand Gesture Drone",
    "price": 29.99,
    "category": "Toys",
    "stock": 14
}, {
    "id": "01K6EQZ99B6M1HGEGYAX401RZG",
    "name": "Portable Grill Cover",
    "price": 24.99,
    "category": "Outdoor",
    "stock": 79
}, {
    "id": "01K6EQZ99CZ8PRTPZAZNTRX6F1",
    "name": "Spinach and Cheese Stuffed Shells",
    "price": 5.99,
    "category": "Food - Frozen Meals",
    "stock": 39
}, {
    "id": "01K6EQZ99CVZSD3AKR3MAR9YFC",
    "name": "Canned Black Beans",
    "price": 1.29,
    "category": "Food - Canned Goods",
    "stock": 74
}, {
    "id": "01K6EQZ99D267BHTQGMZ208KQ2",
    "name": "Artisan Flatbreads",
    "price": 2.99,
    "category": "Food - Bakery",
    "stock": 48
}, {
    "id": "01K6EQZ99EYV9WJ0ZAVA41XYEA",
    "name": "Travel Shoe Bags Set",
    "price": 15.99,
    "category": "Travel",
    "stock": 36
}, {
    "id": "01K6EQZ99EWR1P6SX3466GFT5K",
    "name": "Pumpkin Spice Muffins",
    "price": 3.99,
    "category": "Food - Bakery",
    "stock": 67
}, {
    "id": "01K6EQZ99EJVFVKXBRN3FS65BC",
    "name": "Plant-Based Protein Bars",
    "price": 19.99,
    "category": "Health",
    "stock": 14
}, {
    "id": "01K6EQZ99FNYJ0Z8TGVW96ESNA",
    "name": "Peanut Butter Chocolate Clusters",
    "price": 2.99,
    "category": "Food - Desserts",
    "stock": 48
}, {
    "id": "01K6EQZ99F7QR8HY8WPHFBCSX9",
    "name": "Set of Silicone Cooking Utensils",
    "price": 29.99,
    "category": "Kitchen",
    "stock": 77
}, {
    "id": "01K6EQZ99GB8GG87YV4RVQ7GWA",
    "name": "Almond Joy Snack Bars",
    "price": 2.99,
    "category": "Food - Snacks",
    "stock": 81
}, {
    "id": "01K6EQZ99GSECX3Y8RPK0PKZMM",
    "name": "Rechargeable Battery Organizer",
    "price": 17.99,
    "category": "Home",
    "stock": 68
}, {
    "id": "01K6EQZ99HMGDSZZ0GTPN7AQXY",
    "name": "Blackberry Compote",
    "price": 5.29,
    "category": "Food - Condiments",
    "stock": 28
}, {
    "id": "01K6EQZ99HD8WE99G2MHM3GHV6",
    "name": "Coconut Oil Spray",
    "price": 4.99,
    "category": "Food - Cooking Oils",
    "stock": 86
}, {
    "id": "01K6EQZ99J8DKJTBZ66C43Q3DS",
    "name": "Laptop Sleeve",
    "price": 24.99,
    "category": "Accessories",
    "stock": 6
}, {
    "id": "01K6EQZ99JWR9T0CHGT0ATGNV5",
    "name": "Children's Science Experiment Lab Kit",
    "price": 29.99,
    "category": "Toys",
    "stock": 58
}, {
    "id": "01K6EQZ99KB4HDWKGBVJ7CEN41",
    "name": "Pet Bed",
    "price": 39.99,
    "category": "Pets",
    "stock": 12
}, {
    "id": "01K6EQZ99KNPSANJBFS16RW3W3",
    "name": "Gingerbread House Kit",
    "price": 6.99,
    "category": "Food - Baking",
    "stock": 63
}, {
    "id": "01K6EQZ99MYNQW3736RZVZQ4TJ",
    "name": "LED Flashing Pet Collar",
    "price": 14.99,
    "category": "Pets",
    "stock": 32
}, {
    "id": "01K6EQZ99MH0MB7QMMDSM7W0ST",
    "name": "Outdoor Mosquito Repellent Lantern",
    "price": 34.99,
    "category": "Outdoor",
    "stock": 78
}, {
    "id": "01K6EQZ99NVF3QN45GHBPM9ENY",
    "name": "Rice Noodles",
    "price": 3.49,
    "category": "Food - Grains",
    "stock": 22
}, {
    "id": "01K6EQZ99NXWDNRH3RKFJJTFM7",
    "name": "Electronic Drum Kit",
    "price": 359.99,
    "category": "Music",
    "stock": 77
}, {
    "id": "01K6EQZ99P4NRNFFHY3TXPP5RM",
    "name": "Travel Pillow with Memory Foam",
    "price": 29.99,
    "category": "Travel",
    "stock": 79
}, {
    "id": "01K6EQZ99PVTVYJ189ZG93S849",
    "name": "Oven-Baked Sweet Potato Fries",
    "price": 3.99,
    "category": "Food - Frozen Foods",
    "stock": 9
}, {
    "id": "01K6EQZ99QWF1JYK91G3TPCWSB",
    "name": "Travel Pillow",
    "price": 22.99,
    "category": "Travel",
    "stock": 76
}, {
    "id": "01K6EQZ99QFXJBKC369FYBDX0X",
    "name": "Balsamic Glazed Brussels Sprouts",
    "price": 4.99,
    "category": "Food - Vegetables",
    "stock": 65
}, {
    "id": "01K6EQZ99RZP8NKM0M090DQ9Y5",
    "name": "Wireless Keyboard and Mouse Combo",
    "price": 34.99,
    "category": "Electronics",
    "stock": 84
}, {
    "id": "01K6EQZ99RF9XY6WNDVPDS21C9",
    "name": "Ice Cream Maker",
    "price": 79.99,
    "category": "Kitchen",
    "stock": 9
}, {
    "id": "01K6EQZ99SV1HYDQ8H4DWB03SK",
    "name": "Taro Chips",
    "price": 3.59,
    "category": "Food - Snacks",
    "stock": 55
}, {
    "id": "01K6EQZ99SB8R3BDN0ZGAHXSQW",
    "name": "Portable Solar Generator",
    "price": 399.99,
    "category": "Outdoor",
    "stock": 92
}, {
    "id": "01K6EQZ99TQM6YQQ80SW8HQ3Z2",
    "name": "Cinnamon Sugar Donuts",
    "price": 4.99,
    "category": "Food - Bakery",
    "stock": 33
}, {
    "id": "01K6EQZ99TY92MTVR3WWXS434N",
    "name": "Face Mask Set",
    "price": 19.99,
    "category": "Health",
    "stock": 82
}, {
    "id": "01K6EQZ99V93KTBYG7QGN653ZR",
    "name": "Party Mini Dress",
    "price": 69.99,
    "category": "Clothing - Dresses",
    "stock": 53
}, {
    "id": "01K6EQZ99V157KEKX78JP0FCFE",
    "name": "Gluten-Free Brownies",
    "price": 4.99,
    "category": "Food - Baking",
    "stock": 87
}, {
    "id": "01K6EQZ99WY1DA4WFVFPRMR6JB",
    "name": "Toilet Paper (12 rolls)",
    "price": 8.99,
    "category": "Food - Household",
    "stock": 43
}, {
    "id": "01K6EQZ99WB62SWAQ1SWP37AQ2",
    "name": "Electric Fondue Pot",
    "price": 39.99,
    "category": "Kitchen",
    "stock": 31
}, {
    "id": "01K6EQZ99XCTX1SZDP01RWB4ZR",
    "name": "Vegetarian Pizza",
    "price": 5.49,
    "category": "Food - Frozen Foods",
    "stock": 65
}, {
    "id": "01K6EQZ99XJ65DPRM6WNXP86F7",
    "name": "Canned Black Beans",
    "price": 1.29,
    "category": "Food - Canned Goods",
    "stock": 57
}, {
    "id": "01K6EQZ99Y0EHD61Q5YAY3AB52",
    "name": "Tomatillo Salsa",
    "price": 3.29,
    "category": "Food - Condiments",
    "stock": 20
}, {
    "id": "01K6EQZ99Z566VHF0SV5AGJ40T",
    "name": "Organic Almonds",
    "price": 8.99,
    "category": "Food - Nuts",
    "stock": 42
}, {
    "id": "01K6EQZ99ZP66JY91G4T7YANSV",
    "name": "Window Bird Feeder",
    "price": 19.99,
    "category": "Outdoor",
    "stock": 93
}, {
    "id": "01K6EQZ9A0TR4SGQ4P5WRHAW84",
    "name": "Mayonnaise",
    "price": 3.29,
    "category": "Food - Condiments",
    "stock": 13
}, {
    "id": "01K6EQZ9A08XQZ1QT3RXYQ56X8",
    "name": "Pet Reflective Vest",
    "price": 18.99,
    "category": "Pets",
    "stock": 51
}, {
    "id": "01K6EQZ9A1R6DYC7ACNW5DC4WC",
    "name": "Marinara Sauce",
    "price": 3.49,
    "category": "Food - Condiments",
    "stock": 91
}, {
    "id": "01K6EQZ9A1V0F6SDF5ZS7W0Z8T",
    "name": "Tactical Backpack",
    "price": 59.99,
    "category": "Outdoor",
    "stock": 41
}, {
    "id": "01K6EQZ9A2806RAGBWYFZ4Y1YZ",
    "name": "Eco-Friendly Cleaning Cloths",
    "price": 12.99,
    "category": "Home",
    "stock": 66
}, {
    "id": "01K6EQZ9A2HV2J8ZG12K4C7DPR",
    "name": "Peanut Butter Filled Pretzels",
    "price": 3.99,
    "category": "Food - Snacks",
    "stock": 94
}, {
    "id": "01K6EQZ9A3CPSNWM3WDTTZSXD2",
    "name": "Halloween Decoration Set",
    "price": 29.99,
    "category": "Home",
    "stock": 81
}, {
    "id": "01K6EQZ9A34SJTFEWVAH5KB2DW",
    "name": "Thyme",
    "price": 2.49,
    "category": "Food - Fresh Produce",
    "stock": 15
}, {
    "id": "01K6EQZ9A4QRZ4GGXPW8J04M87",
    "name": "Wireless Earbuds",
    "price": 69.99,
    "category": "Audio",
    "stock": 88
}, {
    "id": "01K6EQZ9A43DTQ8P2PW0EWQ8ZB",
    "name": "Wall-Mounted Spice Rack",
    "price": 39.99,
    "category": "Kitchen",
    "stock": 92
}, {
    "id": "01K6EQZ9A58E8K51KRDW5EAEF2",
    "name": "Peanut Butter Cookies",
    "price": 3.49,
    "category": "Food - Bakery",
    "stock": 3
}, {
    "id": "01K6EQZ9A50MY52Z3DBKG6GC85",
    "name": "Almond Butter Granola Bars",
    "price": 4.99,
    "category": "Food - Snacks",
    "stock": 74
}, {
    "id": "01K6EQZ9A6711TVG79DXB0S3B1",
    "name": "Microfiber Cleaning Cloth Set",
    "price": 9.99,
    "category": "Home",
    "stock": 67
}, {
    "id": "01K6EQZ9A61BHV6473PH7NCBF6",
    "name": "Decorative Wall Tapestry",
    "price": 34.99,
    "category": "Home",
    "stock": 34
}, {
    "id": "01K6EQZ9A75KPJ9TG6K7KRQDEW",
    "name": "Frozen Fruit Medley",
    "price": 5.99,
    "category": "Food - Frozen Foods",
    "stock": 35
}, {
    "id": "01K6EQZ9A7JAWE6RTZ2YPEWVAP",
    "name": "Fitness Balance Ball",
    "price": 24.99,
    "category": "Fitness",
    "stock": 27
}, {
    "id": "01K6EQZ9A8B03K1FPS92HE8RDY",
    "name": "Creamy Spinach Dip",
    "price": 5.99,
    "category": "Food - Prepared Foods",
    "stock": 53
}, {
    "id": "01K6EQZ9A8HJ1W82MNTE0025EE",
    "name": "Ranch Dressing",
    "price": 2.59,
    "category": "Food - Condiments",
    "stock": 66
}, {
    "id": "01K6EQZ9A9200V57F1NEVWQF49",
    "name": "Adjustable Garden Rake",
    "price": 22.99,
    "category": "Garden",
    "stock": 92
}, {
    "id": "01K6EQZ9A9K72JFTRSF363PP2K",
    "name": "Portable Pet Bathing Tool",
    "price": 29.99,
    "category": "Pets",
    "stock": 96
}, {
    "id": "01K6EQZ9AAC7W1P53BYVRCGSF6",
    "name": "Fleece Throw Blanket",
    "price": 29.99,
    "category": "Home",
    "stock": 83
}, {
    "id": "01K6EQZ9AA25AG6N0VPBMJEBKB",
    "name": "Travel Sewing Kit",
    "price": 12.99,
    "category": "Travel",
    "stock": 51
}, {
    "id": "01K6EQZ9ABK18GN5SGA125F50C",
    "name": "Smartphone Tripod",
    "price": 29.99,
    "category": "Photography",
    "stock": 22
}, {
    "id": "01K6EQZ9ABSMRKDE17SCGHR80E",
    "name": "Laptop Backpack",
    "price": 69.99,
    "category": "Accessories",
    "stock": 29
}, {
    "id": "01K6EQZ9ACVRK67H1CCN6K7DKC",
    "name": "Woven Storage Baskets",
    "price": 24.99,
    "category": "Home",
    "stock": 83
}, {
    "id": "01K6EQZ9ACHPTMJPYZGK12DPTY",
    "name": "Pet Caress Brush",
    "price": 12.99,
    "category": "Pets",
    "stock": 60
}, {
    "id": "01K6EQZ9ADT5YM680H8419STZZ",
    "name": "Almond Joy Snack Bars",
    "price": 2.99,
    "category": "Food - Snacks",
    "stock": 70
}, {
    "id": "01K6EQZ9AE8967AKKXKSQHJGVN",
    "name": "Indoor Grill",
    "price": 59.99,
    "category": "Kitchen",
    "stock": 8
}, {
    "id": "01K6EQZ9AEEX048X1K23C0GWBW",
    "name": "Thai Basil Fried Rice",
    "price": 5.99,
    "category": "Food - Frozen",
    "stock": 45
}, {
    "id": "01K6EQZ9AEYZ375V2Q1YKX052G",
    "name": "Garden Vegetable Soup",
    "price": 3.29,
    "category": "Food - Canned Goods",
    "stock": 82
}, {
    "id": "01K6EQZ9AF6VCR6B6SF05B0AET",
    "name": "Indestructible Dog Toy",
    "price": 15.99,
    "category": "Pets",
    "stock": 45
}, {
    "id": "01K6EQZ9AFH17NZW580AD05WBJ",
    "name": "Linen Trousers",
    "price": 44.99,
    "category": "Clothing - Bottoms",
    "stock": 64
}, {
    "id": "01K6EQZ9AG5Y8R6PRZKGA9W26R",
    "name": "Bamboo Memory Foam Pillow",
    "price": 34.99,
    "category": "Home",
    "stock": 71
}]


module.exports = products;