require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    Events
} = require('discord.js');

// Import security events
const memberJoin = require('./events/memberJoin');

// Initialize Discord client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Load member monitoring
memberJoin(client);

// Bot startup
client.once(Events.ClientReady, (bot) => {
    console.log('================================');
    console.log('PMC GUARDIAN BY UNO');
    console.log('================================');
    console.log(`Bot Name: ${bot.user.tag}`);
    console.log(`Bot ID: ${bot.user.id}`);
    console.log(`Servers: ${bot.guilds.cache.size}`);
    console.log('Status: ONLINE');
    console.log('Member Monitoring: ACTIVE');
    console.log('================================');

    client.user.setActivity('PMC Server Security', {
        type: 3
    });
});

// Error handling
client.on(Events.Error, (error) => {
    console.error('Discord Error:', error);
});

// Validate token
if (!process.env.DISCORD_TOKEN) {
    console.error('ERROR: DISCORD_TOKEN is missing!');
    process.exit(1);
}

// Connect bot
client.login(process.env.DISCORD_TOKEN);
