
const { Client, GatewayIntentBits, ChannelType, PermissionsBitField } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const roles = [
  "Owner",
  "Founder",
  "Co-Owner",
  "Admin",
  "Moderator",
  "Support",
  "VIP",
  "Member"
];

const categories = {
  "📌・المعلومات": [
    "القوانين",
    "الإعلانات",
    "الترحيب"
  ],
  "💬・المجتمع": [
    "الدردشة-العامة",
    "الألعاب",
    "الفعاليات"
  ],
  "🎫・الدعم": [
    "فتح-تذكرة"
  ],
  "🛒・المتجر": [
    "المتجر"
  ],
  "🔒・الإدارة": [
    "سجل-الإدارة"
  ]
};

client.once("ready", async () => {
  console.log(`Bot online: ${client.user.tag}`);

  for (const guild of client.guilds.cache.values()) {
    try {
      for (const roleName of roles) {
        if (!guild.roles.cache.some(r => r.name === roleName)) {
          await guild.roles.create({
            name: roleName,
            reason: "MDZ System setup"
          });
        }
      }

      for (const [categoryName, channelNames] of Object.entries(categories)) {
        let category = guild.channels.cache.find(
          c => c.name === categoryName &&
          c.type === ChannelType.GuildCategory
        );

        if (!category) {
          category = await guild.channels.create({
            name: categoryName,
            type: ChannelType.GuildCategory
          });
        }

        for (const channelName of channelNames) {
          const exists = guild.channels.cache.some(
            c => c.name === channelName &&
            c.parentId === category.id
          );

          if (!exists) {
            await guild.channels.create({
              name: channelName,
              type: ChannelType.GuildText,
              parent: category.id
            });
          }
        }
      }

      console.log(`Setup complete: ${guild.name}`);
    } catch (error) {
      console.error("Setup error:", error);
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
 
