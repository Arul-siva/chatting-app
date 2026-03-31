const Gun = require('gun');
const PORT = process.env.PORT || 8765;
const server = require('http').createServer().listen(PORT, () => {
    console.log('-------------------------------------------');
    console.log('💌 LoveChat Local Relay Server is running! 💌');
    console.log('📡 Listening on http://localhost:8765/gun');
    console.log('✅ Keep this terminal window open while chatting.');
    console.log('-------------------------------------------');
});
Gun({web: server});
