require("dotenv").config();
const {
Client,
GatewayIntentBits,
ActionRowBuilder,
ButtonBuilder,
ButtonStyle,
EmbedBuilder
} = require("discord.js");

const client = new Client({
intents: [
GatewayIntentBits.Guilds,
GatewayIntentBits.GuildMembers,
GatewayIntentBits.GuildMessages,
GatewayIntentBits.MessageContent
]
});

client.once("ready", () => {
console.log("Bot online!");
});

// GANTI DENGAN ROLE ID KAMU
const MALE_ROLE = "1467353184178667750";
const FEMALE_ROLE = "1467350776325083362";

client.on("interactionCreate", async interaction => {
if (!interaction.isButton()) return;

let role;

if (interaction.customId === "male") role = MALE_ROLE;
if (interaction.customId === "female") role = FEMALE_ROLE;

if (!role) return;

await interaction.member.roles.add(role).catch(console.error);

await interaction.reply({
content: "✅ Role berhasil ditambahkan!",
ephemeral: true
});
});

client.on("messageCreate", async msg => {

if (msg.content === "!verify") {

const embed = new EmbedBuilder()
.setTitle("✨ Take Your Role")
.setDescription("Pilih role kamu dengan tombol di bawah.\n\n👑 Male\n💎 Female")
.setColor(0x0f172a)
.setFooter({ text: "Klik sekali saja ya." });

const maleBtn = new ButtonBuilder()
.setCustomId("male")
.setLabel("Male")
.setEmoji("👑")
.setStyle(ButtonStyle.Primary);

const femaleBtn = new ButtonBuilder()
.setCustomId("female")
.setLabel("Female")
.setEmoji("💎")
.setStyle(ButtonStyle.Secondary);

const row = new ActionRowBuilder().addComponents(maleBtn, femaleBtn);

msg.channel.send({
embeds: [embed],
components: [row]
});
}
});

client.login(process.env.TOKEN);
