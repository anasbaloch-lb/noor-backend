const express = require('express');
const cors = require('cors');
const fs = require('fs'); // Yeh library file save karne ke liye hoti hai (install nahi karni parti)
const path = require('path');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Form Submission ka API Endpoint
app.post('/api/book-trial', (req, res) => {
    const { fullName, email, phone, course } = req.body;

    // Naya data jo user ne form mein fill kiya
    const newUserData = {
        fullName,
        email,
        phone,
        course,
        submittedAt: new Date().toISOString()
    };

    const filePath = path.join(__dirname, 'requests.json');

    // Pehle se majood data read karein
    fs.readFile(filePath, 'utf8', (err, data) => {
        let json = [];
        
        if (!err && data) {
            json = JSON.parse(data); // Purana data read kiya
        }

        json.push(newUserData); // Naya data list mein add kiya

        // Dobara file mein save kar diya
        fs.writeFile(filePath, JSON.stringify(json, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: "Data save nahi ho saka." });
            }
            res.status(200).json({ message: "Aapki request kamyabi se save ho gayi hai!" });
        });
    });
});

// Server run karne ke liye port
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});