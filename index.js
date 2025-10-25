// --- Step 2: The Webhook Receiver Server Logic ---

// 1. Import necessary libraries
const express = require('express');
const bodyParser = require('body-parser'); // Used to parse the JSON data from Libromi
const app = express();
const port = 3000; // Standard port for local development

// 2. Configure Express to handle JSON POST requests
app.use(bodyParser.json());

// 3. Define the Webhook Endpoint (The URL that Libromi will call)
// Your Webhook URL will be the deployed domain + this path: /api/libromi/webhook
app.post('/api/libromi/webhook', (req, res) => {
    // --- THIS IS WHERE THE MAGIC HAPPENS ---
    const payload = req.body;

    // 4. Log the incoming data (The "Save to Database" Step)
    console.log('--- Incoming Webhook from Libromi ---');
    console.log('User ID:', payload.user_id);
    console.log('Message Text:', payload.message_text);
    console.log('Full Payload Received:', payload);

    // NOTE FOR YOUR TEAM: 
    // This console.log() line is where you will replace the code 
    // with your actual Firestore/MongoDB database connection logic.
    // E.g., db.collection('messages').add(payload);

    // 5. Always send a success response back to Libromi
    // This tells Libromi the data transfer was successful.
    res.status(200).send({ status: 'success', message: 'Data received and logged.' });
});


// 6. Start the Server
app.listen(port, () => {
    console.log(`Webhook server running locally at http://localhost:${port}`);
    console.log('Waiting for Libromi POST requests...');
});

// To run this:
// 1. npm install (to install express and body-parser)
// 2. node index.js (to start the server)
