const products = [
    {
        id: 1,
        name: "Wireless Mouse",
        category: "Electronics",
        price: 799,
        rating: 4.2,
        image: "https://uniquec.com/wp-content/uploads/235-600x600.jpg"
    },
    {
        id: 2,
        name: "Bluetooth Headphones",
        category: "Electronics",
        price: 1999,
        rating: 4.5,
        image: "https://m.media-amazon.com/images/I/81aXEhXj4zL._AC_SY200_QL15_.jpg"
    },
    {
        id: 3,
        name: "Laptop Backpack",
        category: "Accessories",
        price: 1299,
        rating: 4.1,
        image: "https://www.fgear.in/cdn/shop/files/1_1f175c6c-a75d-4f09-af09-a7447bb861a5.jpg?v=1714969299&width=1946"
    },
    {
        id: 4,
        name: "Mechanical Keyboard",
        category: "Electronics",
        price: 2499,
        rating: 4.6,
        image: "https://images-cdn.ubuy.co.in/63400c68afe02d2b0c7aeb85-mechanical-gaming-keyboard-87-keys-small.jpg"
    },
    {
        id: 5,
        name: "Smartphone Stand",
        category: "Electronics",
        price: 499,
        rating: 4.0,
        image: "https://www.fingers.co.in/secure/api/uploads/products/1684831056_Black1.png"
    },

    {
        id: 6,
        name: "Office Chair",
        category: "Furniture",
        price: 5999,
        rating: 4.3,
        image: "https://img.freepik.com/free-psd/modern-white-office-chair-with-chrome-accents_191095-80595.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        id: 7,
        name: "Wooden Desk",
        category: "Furniture",
        price: 8999,
        rating: 4.4,
        image: "https://www.woodsala.com/cdn/shop/files/IMG_6814_1a57ae53-1d33-4f8c-a2e2-5f37a73ea297.jpg?v=1715849046"
    },
    {
        id: 8,
        name: "LED Monitor",
        category: "Electronics",
        price: 10999,
        rating: 4.5,
        image: "https://5.imimg.com/data5/IO/YA/MY-3203416/led-computer-monitors.jpg"
    },
    {
        id: 9,
        name: "Table Lamp",
        category: "Home & Kitchen",
        price: 699,
        rating: 4.2,
        image: "https://m.media-amazon.com/images/I/71D2YNJoNNL.jpg"
    },
    {
        id: 10,
        name: "Bookshelf",
        category: "Furniture",
        price: 3499,
        rating: 4.3,
        image: "https://m.media-amazon.com/images/I/61ewEvPy2wL._UF894,1000_QL80_.jpg"
    },

    {
        id: 11,
        name: "Coffee Mug",
        category: "Home & Kitchen",
        price: 299,
        rating: 4.0,
        image: "https://ih1.redbubble.net/image.446416728.5183/ur,mug_lifestyle,square,1000x1000.webp"
    },
    {
        id: 12,
        name: "Water Bottle",
        category: "Home & Kitchen",
        price: 499,
        rating: 4.2,
        image: "https://m.media-amazon.com/images/I/81FxQKQHXxL.jpg"
    },
    {
        id: 13,
        name: "Non-stick Frying Pan",
        category: "Home & Kitchen",
        price: 899,
        rating: 4.1,
        image: "https://images-cdn.ubuy.co.in/65233fe537df275d5852c3c0-amazon-basics-3-piece-non-stick-frying.jpg"
    },
    {
        id: 14,
        name: "Cooking Knife Set",
        category: "Home & Kitchen",
        price: 1599,
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/71E+Y1oHn8L.jpg"
    },
    {
        id: 15,
        name: "Pressure Cooker",
        category: "Home & Kitchen",
        price: 2499,
        rating: 4.4,
        image: "https://vinodcookware.com/cdn/shop/files/PSP01619.jpg?v=1754126967"
    },

    {
        id: 16,
        name: "T-shirt",
        category: "Fashion",
        price: 599,
        rating: 4.1,
        image: "https://images-na.ssl-images-amazon.com/images/I/71CVyeVi3CL._AC_UL600_SR600,600_.jpg"
    },
    {
        id: 17,
        name: "Jeans",
        category: "Fashion",
        price: 1499,
        rating: 4.3,
        image: "https://t4.ftcdn.net/jpg/01/82/33/39/360_F_182333927_rlinBy4kNpNVeI2qNeCAWwxlc44FVW3D.jpg"
    },
    {
        id: 18,
        name: "Sneakers",
        category: "Fashion",
        price: 2999,
        rating: 4.5,
        image: "https://img.freepik.com/free-photo/background-red-retro-model-tennis_1203-3993.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        id: 19,
        name: "Wrist Watch",
        category: "Fashion",
        price: 3999,
        rating: 4.4,
        image: "https://m.media-amazon.com/images/I/71j5DpNODvL._UY1000_.jpg"
    },
    {
        id: 20,
        name: "Sunglasses",
        category: "Fashion",
        price: 999,
        rating: 4.2,
        image: "https://cdn.pixabay.com/photo/2017/07/13/12/21/wood-sunglasses-2500253_1280.jpg"
    },

    {
        id: 21,
        name: "Novel Book",
        category: "Books",
        price: 399,
        rating: 4.5,
        image: "https://marketplace.canva.com/EAFaQMYuZbo/1/0/1003w/canva-brown-rusty-mystery-novel-book-cover-hG1QhA7BiBU.jpg"
    },
    {
        id: 22,
        name: "Science Journal",
        category: "Books",
        price: 799,
        rating: 4.3,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvHfjOdh1I9N32i89j2-VjTCapEL8t-QV-cA&s"
    },
    {
        id: 23,
        name: "Children’s Story Book",
        category: "Books",
        price: 299,
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/71FINh58cEL.jpg"
    },
    {
        id: 24,
        name: "Cookbook",
        category: "Books",
        price: 599,
        rating: 4.4,
        image: "https://m.media-amazon.com/images/I/61UVSDlkL4L._UF1000,1000_QL80_.jpg"
    },
    {
        id: 25,
        name: "Comics",
        category: "Books",
        price: 199,
        rating: 4.2,
        image: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781582703572/so-you-want-to-be-a-comic-book-artist-9781582703572_hr.jpg"
    },

    {
        id: 26,
        name: "Football",
        category: "Sports",
        price: 799,
        rating: 4.5,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUx6N3OaSs6mHOm3Vwj6Hd47Ot_bTik3WTWw&s"
    },
    {
        id: 27,
        name: "Cricket Bat",
        category: "Sports",
        price: 1999,
        rating: 4.4,
        image: "https://tiimg.tistatic.com/fp/1/007/226/red-cricket-leather-ball-183.jpg"
    },
    {
        id: 28,
        name: "Tennis Racket",
        category: "Sports",
        price: 2499,
        rating: 4.3,
        image: "https://img.freepik.com/free-vector/two-racket-tennis-ball-illustration_24877-60158.jpg"
    },
    {
        id: 29,
        name: "Badminton Shuttlecock",
        category: "Sports",
        price: 199,
        rating: 4.1,
        image: "https://img.freepik.com/premium-vector/colorful-feather-shuttlecock-isolated-white_263753-4295.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        id: 30,
        name: "Yoga Mat",
        category: "Sports",
        price: 699,
        rating: 4.5,
        image: "https://iklstore.com/wp-content/uploads/2023/10/41qB-OiHs9L._AC_UF8941000_QL80_.jpg"
    },

    {
        id: 31,
        name: "Smartphone",
        category: "Electronics",
        price: 14999,
        rating: 4.7,
        image: "https://image.made-in-china.com/2f0j00rOqoksSnpZcH/Brand-New-4G-Smart-Phone-Original-3GB-64GB-6-5inch-Smartphone-Mobile-Phone-Android-9-Fast-Charge-cellular-Mobile-Phone-Low-Price.webp"
    },
    {
        id: 32,
        name: "Tablet",
        category: "Electronics",
        price: 9999,
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/71ajrL7sHNL._UF1000,1000_QL80_.jpg"
    },
    {
        id: 33,
        name: "Smartwatch",
        category: "Electronics",
        price: 4999,
        rating: 4.4,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDrD39r4bk9FUfZWs4NAeONKgAsVDivrytOg&s"
    },
    {
        id: 34,
        name: "Power Bank",
        category: "Electronics",
        price: 1499,
        rating: 4.3,
        image: "https://img.freepik.com/free-vector/powerbank-battery-charger-realistic-icons-set-with-black-silver-devices-isolated-vector-illustration_1284-81780.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        id: 35,
        name: "Portable Speaker",
        category: "Electronics",
        price: 2999,
        rating: 4.5,
        image: "https://m.media-amazon.com/images/I/715zXQoXZPL._UF1000,1000_QL80_.jpg"
    },

    {
        id: 36,
        name: "Bed Sheet",
        category: "Home & Kitchen",
        price: 1299,
        rating: 4.2,
        image: "https://cdn.shopclues.com/images/thumbnails/27260/320/320/BD17A1447842977.jpg"
    },
    {
        id: 37,
        name: "Pillow",
        category: "Home & Kitchen",
        price: 499,
        rating: 4.3,
        image: "https://5.imimg.com/data5/EM/RG/MY-24695136/pillows-colour.jpg"
    },
    {
        id: 38,
        name: " Curtains",
        category: "Home & Kitchen",
        price: 1599,
        rating: 4.4,
        image: "https://drapestory.in/cdn/shop/files/553_1_64e7341e-be03-49b3-b114-c2683ca1d179.jpg?v=1695449550"
    },
    {
        id: 39,
        name: "Wall Clock",
        category: "Home & Kitchen",
        price: 899,
        rating: 4.2,
        image: "https://img.freepik.com/premium-vector/round-wall-clock-cartoon_119631-491.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        id: 40,
        name: "Dining Table",
        category: "Furniture",
        price: 12999,
        rating: 4.6,
        image: "https://images-cdn.ubuy.co.in/6539964757e9011b9f381eaf-povison-round-dining-table-for-6-modern.jpg"
    },

    {
        id: 41,
        name: "Toy Car",
        category: "Toys",
        price: 299,
        rating: 4.1,
        image: "https://toyloft.in/cdn/shop/files/McQueenRacingCar_2.jpg?v=1715861879"
    },
    {
        id: 42,
        name: "Doll",
        category: "Toys",
        price: 499,
        rating: 4.3,
        image: "https://rukminim2.flixcart.com/image/480/640/xif0q/doll-doll-house/v/h/a/doll-set-movable-joint-makeup-cute-girl-brown-eyes-fashionable-original-imagmyezrq2fe2de.jpeg?q=90"
    },
    {
        id: 43,
        name: "Puzzle Game",
        category: "Toys",
        price: 699,
        rating: 4.5,
        image: "https://static.vecteezy.com/system/resources/thumbnails/012/850/189/small_2x/jigsaw-puzzle-education-game-with-elephant-and-rhino-in-the-jungle-vector.jpg"
    },
    {
        id: 44,
        name: "Remote Control Drone",
        category: "Toys",
        price: 5999,
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61yXSFQus6L._UF1000,1000_QL80_.jpg"
    },
    {
        id: 45,
        name: "LEGO Set",
        category: "Toys",
        price: 3999,
        rating: 4.6,
        image: "https://www.jiomart.com/images/product/original/rvflwfldba/lego-city-fire-station-and-fire-engine-building-toy-set-153-pieces-multicolour-4y-product-images-orvflwfldba-p608148335-0-202402231656.jpg?im=Resize=(1000,1000)"
    },

    {
        id: 46,
        name: "Guitar",
        category: "Music",
        price: 5999,
        rating: 4.5,
        image: "https://www.cortguitars.com/wp-content/uploads/2025/01/cort-es-oc4-btsg-electric-acoustic-guitar-grid.jpg"
    },
    {
        id: 47,
        name: "Piano Keyboard",
        category: "Music",
        price: 9999,
        rating: 4.6,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYK3a9oHq0JlqpeRaaTtD_FX037iqoc7c0Ag&s"
    },
    {
        id: 48,
        name: "Drum Set",
        category: "Music",
        price: 14999,
        rating: 4.4,
        image: "https://m.media-amazon.com/images/I/71QSwh6GHkL.jpg"
    },
    {
        id: 49,
        name: "Violin",
        category: "Music",
        price: 7999,
        rating: 4.3,
        image: "https://t3.ftcdn.net/jpg/00/10/72/88/360_F_10728874_7aVGyJqe4Zx3W9HKTRbbVPznuR8CrAdp.jpg"
    },
    {
        id: 50,
        name: "Microphone",
        category: "Music",
        price: 2999,
        rating: 4.5,
        image: "https://img.freepik.com/free-vector/retro-monochrome-music-microphone-concept_225004-1213.jpg"
    },
];

export default products;
