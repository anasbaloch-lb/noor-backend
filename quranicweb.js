// HTML ke form ko select kiya uski id 'trialForm' se
document.getElementById('trialForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Form submit hone par page ko refresh hone se rokne ke liye

    // Form ka saara data nikalna
    const formData = new FormData(e.target);
    const data = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        course: formData.get('course')
    };

    try {
        // 🌟 LOCALHOST KO HATA KAR APNA LIVE VERCEL LINK LAGAYEIN 🌟
        const response = await fetch('https://noor-backend-one.vercel.app/api/book-trial', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert("Mubarak ho! " + result.message);
            e.target.reset(); // Form ko khaali karne ke liye
        } else {
            alert("Masla aaya: " + result.error);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Server se connect nahi ho saka. Pehle check karein internet chal raha hai ya nahi.");
    }
});