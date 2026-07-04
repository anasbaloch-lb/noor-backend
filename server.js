import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
// Baki saara code upar wese hi rehne dein...

// Is line ko check karein ya is se replace kar dein:
app.use(cors({
    origin: '*', // Yeh har website/origin ko data bhejne ki ijazat deta hai
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));

// Baki niche ka routes aur Supabase waala code wese hi rehne dein...
app.use(express.json());

// Supabase Connection
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

// API Endpoint for booking trial
app.post('/api/book-trial', async (req, res) => {
    const { fullName, email, phone, course } = req.body;

    if (!fullName || !email || !phone || !course) {
        return res.status(400).json({ error: "Tamam maloomat bharna zaroori hain." });
    }

    try {
        // Data ko online Supabase table mein insert karna
        const { data, error } = await supabase
            .from('trial_requests')
            .insert([{ fullName, email, phone, course }]);

        if (error) throw error;

        res.status(200).json({ message: "Aapki request Supabase cloud par save ho gayi hai!" });
    } catch (error) {
        console.error("Database Error:", error);
        res.status(500).json({ error: "Database mein data save nahi ho saka." });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});