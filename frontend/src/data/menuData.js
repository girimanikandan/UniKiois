export const menuItems = [
    // Rice
    {
        id: 1, name: 'Steamed Rice', price: 80, category: 'Rice', emoji: '🍚',
        description: 'Fluffy basmati steamed rice',
        image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=600&q=80'
    },
    {
        id: 2, name: 'Fried Rice', price: 120, category: 'Rice', emoji: '🍛',
        description: 'Veggie fried rice with soy sauce',
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80'
    },
    {
        id: 3, name: 'Biryani', price: 180, category: 'Rice', emoji: '🥘',
        description: 'Aromatic spiced biryani',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80'
    },
    {
        id: 4, name: 'Lemon Rice', price: 90, category: 'Rice', emoji: '🍋',
        description: 'Tangy lemon seasoned rice',
        image: 'https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=600&q=80'
    },

    // Bread
    {
        id: 5, name: 'Naan', price: 40, category: 'Bread', emoji: '🫓',
        description: 'Soft tandoor-baked naan',
        image: 'https://images.unsplash.com/photo-1600628421055-4d30de868b8f?w=600&q=80'
    },
    {
        id: 6, name: 'Roti', price: 20, category: 'Bread', emoji: '🥙',
        description: 'Whole wheat roti',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80'
    },
    {
        id: 7, name: 'Paratha', price: 50, category: 'Bread', emoji: '🫓',
        description: 'Flaky layered paratha',
        image: 'https://images.unsplash.com/photo-1542574271-7f3b92e6c821?w=600&q=80'
    },
    {
        id: 8, name: 'Garlic Bread', price: 60, category: 'Bread', emoji: '🧄',
        description: 'Crispy garlic butter bread',
        image: 'image.png'
    },

    // Drinks
    {
        id: 9, name: 'Masala Chai', price: 30, category: 'Drinks', emoji: '☕',
        description: 'Hot spiced Indian tea',
        image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80'
    },
    {
        id: 10, name: 'Fresh Juice', price: 60, category: 'Drinks', emoji: '🧃',
        description: 'Seasonal fresh fruit juice',
        image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&q=80'
    },
    {
        id: 11, name: 'Lassi', price: 50, category: 'Drinks', emoji: '🥛',
        description: 'Sweet yogurt drink',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&q=80'
    },
    {
        id: 12, name: 'Cold Coffee', price: 80, category: 'Drinks', emoji: '☕',
        description: 'Iced blended coffee',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80'
    },

    // Snacks
    {
        id: 13, name: 'Samosa', price: 25, category: 'Snacks', emoji: '🥟',
        description: 'Crispy potato samosa',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80'
    },
    {
        id: 14, name: 'Vada Pav', price: 35, category: 'Snacks', emoji: '🍔',
        description: 'Mumbai-style vada pav',
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&q=80'
    },
    {
        id: 15, name: 'Dosa', price: 70, category: 'Snacks', emoji: '🥞',
        description: 'Crispy South Indian dosa',
        image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&q=80'
    },
    {
        id: 16, name: 'Idli', price: 40, category: 'Snacks', emoji: '🍥',
        description: 'Steamed rice cakes with chutney',
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80'
    },
];

export const categories = ['All', 'Rice', 'Bread', 'Drinks', 'Snacks'];

export const categoryMeta = {
    All: { emoji: '🍽️', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80' },
    Rice: { emoji: '🍚', image: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9f0bd?w=400&q=80' },
    Bread: { emoji: '🫓', image: 'https://images.unsplash.com/photo-1621849225286-8e0e40eb4c62?w=400&q=80' },
    Drinks: { emoji: '☕', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80' },
    Snacks: { emoji: '🥟', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80' },
};
