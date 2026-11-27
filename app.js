
const express = require('express');
const path = require('path');
const indexRouter = require('./routes/index');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Use the router for handling routes
app.use('/', indexRouter);

// Catch-all route for handling 404 errors
app.use((req, res, next) => {
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
  });

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

  { Client, GatewayIntentBits } = require('discord.js'); MTU3NTY0ODQ1NTUxMzA4NDEwNg.GqH8rC.ieV2ecs40xYyb-0B1ynhauNMLKbT3w0_833nBg

const joinVoiceChannel) = require('@discordjs/voice');

