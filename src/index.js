require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    Events
} = require('discord.js');

// Security modules
const memberJoin = require('./events/memberJoin');
const memberLeave = require('./events/memberLeave');
const antiRaid = require('./security/antiRaid');

// Initialize bot
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Activate security modules
memberJoin(client);
memberLeave(client);
antiRaid(client);

// Bot startup
client.once(Events.ClientReady, (bot) => {
    console.log('================================');
    console.log('PMC GUARDIAN BY UNO');
    console.log('================================');
    console.log(`Bot: ${bot.user.tag}`);
    console.log(`Bot ID: ${bot.user.id}`);
    console.log(`Servers: ${bot.guilds.cache.size}`);
    console.log('Status: ONLINE');
    console.log('================================');
    console.log('Member Monitoring: ACTIVE');
    console.log('Alternative Detection: ACTIVE');
    console.log('Anti-Raid Protection: ACTIVE');
    console.log('================================');

    client.user.setActivity('PMC Server Security', {
        type: 3
    });
});

// Error handling
client.on(Events.Error, (error) => {
    console.error('Discord Error:', error);
});

// Token validation
if (!process.env.DISCORD_TOKEN) {
    console.error('DISCORD_TOKEN is missing!');
    process.exit(1);
}

// Connect
client.login(process.env.DISCORD_TOKEN);
