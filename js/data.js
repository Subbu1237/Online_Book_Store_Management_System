// Book Data
const booksData = [
    // Fiction Books
    {
        id: 1,
        title: "The Midnight Library",
        author: "Matt Haig",
        category: "fiction",
        price: 1249, // ₹1249
        rating: 4.5,
        reviews: 1248,
        pages: 288,
        published: "2020",
        language: "English",
        cover: "https://imgs.search.brave.com/wPrrslFE1h5vCpVGYno-AU3N79iO-bhptqEKrhQZ9sM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDE5WDlkVldtSkwu/anBn",
        description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?",
        recentBuyers: 23,
        totalSales: 15420,
        stock: 150
    },
    {
        id: 2,
        title: "Where the Crawdads Sing",
        author: "Delia Owens",
        category: "fiction",
        price: 1399, // ₹1399
        rating: 4.7,
        reviews: 2156,
        pages: 384,
        published: "2018",
        language: "English",
        cover: "https://imgs.search.brave.com/OrugfI2XJLBcdkHcKwmd_EgDf1gL68e65zRkSaHPMp0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/OTFOSEUwbkE1UEwu/anBn",
        description: "For years, rumors of the 'Marsh Girl' have haunted Barkley Cove, a quiet town on the North Carolina coast. So in late 1969, when handsome Chase Andrews is found dead, the locals immediately suspect Kya Clark, the so-called Marsh Girl.",
        recentBuyers: 34,
        totalSales: 28750,
        stock: 89
    },
    {
        id: 3,
        title: "The Seven Husbands of Evelyn Hugo",
        author: "Taylor Jenkins Reid",
        category: "fiction",
        price: 1299, // ₹1299
        rating: 4.8,
        reviews: 3421,
        pages: 400,
        published: "2017",
        language: "English",
        cover: "https://m.media-amazon.com/images/I/81LscKUplaL._UF1000,1000_QL80_.jpg",
        description: "Aging and reclusive Hollywood movie icon Evelyn Hugo is finally ready to tell the truth about her glamorous and scandalous life. But when she chooses unknown magazine reporter Monique Grant for the job, no one is more astounded than Monique herself.",
        recentBuyers: 45,
        totalSales: 32180,
        stock: 112
    },

    // Non-Fiction Books
    {
        id: 4,
        title: "Atomic Habits",
        author: "James Clear",
        category: "non-fiction",
        price: 1499, // ₹1499
        rating: 4.9,
        reviews: 4567,
        pages: 320,
        published: "2018",
        language: "English",
        cover: "https://m.media-amazon.com/images/I/81F90H7hnML._UF1000,1000_QL80_.jpg",
        description: "No matter your goals, Atomic Habits offers a proven framework for improving--every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.",
        recentBuyers: 67,
        totalSales: 45320,
        stock: 203
    },
    {
        id: 5,
        title: "Educated",
        author: "Tara Westover",
        category: "non-fiction",
        price: 1349, // ₹1349
        rating: 4.6,
        reviews: 2890,
        pages: 384,
        published: "2018",
        language: "English",
        cover: "https://m.media-amazon.com/images/I/71-4MkLN5jL._UF1000,1000_QL80_.jpg",
        description: "Born to survivalists in the mountains of Idaho, Tara Westover was seventeen the first time she set foot in a classroom. Her family was so isolated from mainstream society that there was no one to ensure the children received an education, and no one to intervene when one of Tara's older brothers became violent.",
        recentBuyers: 28,
        totalSales: 19650,
        stock: 87
    },
    // Sci-Fi Books
    {
        id: 6,
        title: "Dune",
        author: "Frank Herbert",
        category: "sci-fi",
        price: 1599, // ₹1599
        rating: 4.7,
        reviews: 5432,
        pages: 688,
        published: "1965",
        language: "English",
        cover: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Dune_%282021_film%29.jpg/250px-Dune_%282021_film%29.jpg",
        description: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the 'spice' melange, a drug capable of extending life and enhancing consciousness.",
        recentBuyers: 42,
        totalSales: 67890,
        stock: 156
    },
    {
        id: 7,
        title: "The Martian",
        author: "Andy Weir",
        category: "sci-fi",
        price: 1399, // ₹1399
        rating: 4.8,
        reviews: 3876,
        pages: 384,
        published: "2011",
        language: "English",
        cover: "https://m.media-amazon.com/images/I/71Tp86ptAtL._UF894,1000_QL80_.jpg",
        description: "Six days ago, astronaut Mark Watney became one of the first people to walk on Mars. Now, he's sure he'll be the first person to die there. After a dust storm nearly kills him and forces his crew to evacuate while thinking him dead, Mark finds himself stranded and completely alone with no way to even signal Earth.",
        recentBuyers: 31,
        totalSales: 23450,
        stock: 94
    },

    // Mystery Books
    {
        id: 8,
        title: "Gone Girl",
        author: "Gillian Flynn",
        category: "mystery",
        price: 1299, // ₹1299
        rating: 4.4,
        reviews: 6789,
        pages: 432,
        published: "2012",
        language: "English",
        cover: "https://geekymythology.wordpress.com/wp-content/uploads/2015/01/gone-girl.jpg",
        description: "On a warm summer morning in North Carthage, Missouri, it is Nick and Amy Dunne's fifth wedding anniversary. Presents are being wrapped and reservations are being made when Nick's clever and beautiful wife disappears from their rented McMansion on the Mississippi River.",
        recentBuyers: 19,
        totalSales: 34560,
        stock: 76
    },
    {
        id: 9,
        title: "The Girl with the Dragon Tattoo",
        author: "Stieg Larsson",
        category: "mystery",
        price: 1399, // ₹1399
        rating: 4.6,
        reviews: 4321,
        pages: 672,
        published: "2005",
        language: "English",
        cover: "https://ih1.redbubble.net/image.4468093446.1316/flat,750x,075,f-pad,750x1000,f8f8f8.jpg",
        description: "Forty years ago, Harriet Vanger disappeared from a family gathering on the island owned by the powerful Vanger clan. Her body was never found, yet her uncle is convinced it was murder and that the killer is a member of his own tightly knit but dysfunctional family.",
        recentBuyers: 26,
        totalSales: 41230,
        stock: 68
    },

    // Romance Books
    {
        id: 10,
        title: "Beach Read",
        author: "Emily Henry",
        category: "romance",
        price: 1199, // ₹1199
        rating: 4.5,
        reviews: 2154,
        pages: 352,
        published: "2020",
        language: "English",
        cover: "https://m.media-amazon.com/images/I/81o6hfdwCjL._UF350,350_QL50_.jpg",
        description: "A romance writer who no longer believes in love and a literary writer stuck in a rut engage in a summer-long challenge that may just upend everything they believe about happily ever afters.",
        recentBuyers: 38,
        totalSales: 18760,
        stock: 132
    },
    {
        id: 11,
        title: "The Hating Game",
        author: "Sally Thorne",
        category: "romance",
        price: 1099, // ₹1099
        rating: 4.7,
        reviews: 3654,
        pages: 384,
        published: "2016",
        language: "English",
        cover: "https://m.media-amazon.com/images/I/718NPGNgt9L._UF1000,1000_QL80_.jpg",
        description: "Lucy Hutton and Joshua Templeman hate each other. Not dislike. Not begrudgingly tolerate. Hate. And they have no problem displaying their feelings through a series of ritualistic passive aggressive maneuvers as they sit across from each other, executive assistants to co-CEOs of a publishing company.",
        recentBuyers: 52,
        totalSales: 27890,
        stock: 98
    },

    // Additional books for variety
    {
        id: 12,
        title: "Project Hail Mary",
        author: "Andy Weir",
        category: "sci-fi",
        price: 1499, // ₹1499
        rating: 4.9,
        reviews: 1876,
        pages: 496,
        published: "2021",
        language: "English",
        cover: "https://m.media-amazon.com/images/I/81zD9kaVW9L.jpg",
        description: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Except that right now, he doesn't know that. He can't even remember his own name, let alone the nature of his assignment or how to complete it.",
        recentBuyers: 41,
        totalSales: 12340,
        stock: 167
    }
];

// Recent buyers data
const recentBuyersData = [
    { name: "Sarah Johnson", time: "2 minutes ago", avatar: "SJ" },
    { name: "Michael Chen", time: "15 minutes ago", avatar: "MC" },
    { name: "Emma Rodriguez", time: "1 hour ago", avatar: "ER" },
    { name: "David Kim", time: "3 hours ago", avatar: "DK" },
    { name: "Lisa Thompson", time: "5 hours ago", avatar: "LT" },
    { name: "James Wilson", time: "8 hours ago", avatar: "JW" },
    { name: "Maria Garcia", time: "12 hours ago", avatar: "MG" },
    { name: "Robert Taylor", time: "1 day ago", avatar: "RT" }
];

// Reviews data
const reviewsData = [
    {
        id: 1,
        bookId: 1,
        reviewer: "BookLover23",
        rating: 5,
        date: "2024-01-15",
        text: "This book completely changed my perspective on life choices and regret. Matt Haig's writing is both philosophical and accessible. I couldn't put it down!"
    },
    {
        id: 2,
        bookId: 1,
        reviewer: "ReadingAddict",
        rating: 4,
        date: "2024-01-10",
        text: "A beautiful exploration of the 'what if' moments in life. Some parts felt a bit repetitive, but overall a moving and thought-provoking read."
    },
    {
        id: 3,
        bookId: 2,
        reviewer: "NatureLover",
        rating: 5,
        date: "2024-01-12",
        text: "Delia Owens masterfully weaves together a murder mystery with a coming-of-age story. The descriptions of the marsh are absolutely breathtaking."
    },
    {
        id: 4,
        bookId: 4,
        reviewer: "ProductivityGuru",
        rating: 5,
        date: "2024-01-08",
        text: "This book is a game-changer! James Clear breaks down habit formation in such a practical way. I've already implemented several strategies and seen real results."
    }
];

// Function to get random recent buyers
function getRandomRecentBuyers(count = 5) {
    const shuffled = [...recentBuyersData].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Function to get reviews for a specific book
function getBookReviews(bookId) {
    return reviewsData.filter(review => review.bookId === bookId);
}

// Function to get related books (same category, excluding current book)
function getRelatedBooks(bookId, count = 4) {
    const currentBook = booksData.find(book => book.id === bookId);
    if (!currentBook) return [];
    
    const relatedBooks = booksData.filter(book => 
        book.category === currentBook.category && book.id !== bookId
    );
    
    return relatedBooks.slice(0, count);
}

// Function to get book by ID
function getBookById(id) {
    return booksData.find(book => book.id === parseInt(id));
}

// Function to get books by category
function getBooksByCategory(category) {
    if (category === 'all') return booksData;
    return booksData.filter(book => book.category === category);
}

// Function to search books
function searchBooks(query) {
    const lowercaseQuery = query.toLowerCase();
    return booksData.filter(book => 
        book.title.toLowerCase().includes(lowercaseQuery) ||
        book.author.toLowerCase().includes(lowercaseQuery) ||
        book.category.toLowerCase().includes(lowercaseQuery)
    );
}

// Export data for global use
window.booksData = booksData;
window.recentBuyersData = recentBuyersData;
window.reviewsData = reviewsData;
window.getRandomRecentBuyers = getRandomRecentBuyers;
window.getBookReviews = getBookReviews;
window.getRelatedBooks = getRelatedBooks;
window.getBookById = getBookById;
window.getBooksByCategory = getBooksByCategory;
window.searchBooks = searchBooks;

// All prices are now in rupees (₹) as numbers, so update any code that displays prices to use the ₹ symbol instead of $.
// For example, in your UI rendering logic, use: ₹${book.price} instead of $${book.price}