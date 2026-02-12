const express = require('express');
const cors = require('cors'); // Ensure this is here
const app = express();

app.use(cors()); // This allows the website to talk to the server
app.use(express.json());

// Your simulator code here...
app.post('/generate-brand', (req, res) => {
    const { idea } = req.body;
    console.log("🚀 Server received idea:", idea);
    
    // Simulator data
    const data = {
        name: "EcoGlow",
        tagline: "Nature's touch for your skin.",
        voice: "Pure and Natural",
        logoUrl: "https://cdn-icons-png.flaticon.com/512/3050/3050525.png",
        instaPostUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
        instagram_captions: ["Clean beauty.", "Earth first.", "Glow naturally."]
    };
    
    setTimeout(() => res.json(data), 1000);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));