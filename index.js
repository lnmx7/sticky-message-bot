require('./env'); // يقرأ .env
const fs = require('fs');
const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

const SITE = process.env.SITE_URL || 'https://ahmadds.qzz.io';
const EPH = MessageFlags.Ephemeral;
const DELAY = 3000;

/* db[channelId] = { guild, text, last } */
const FILE = 'sticky.json';
let db = {};
try { if (fs.existsSync(FILE)) db = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) { console.error('تعذّرت قراءة', FILE, e.message); }
const flush = () => { try { fs.writeFileSync(FILE + '.tmp', JSON.stringify(db)); fs.renameSync(FILE + '.tmp', FILE); } catch (e) { console.error('save failed:', e.message); } };
let timer = null;
const save = () => { if (!timer) timer = setTimeout(() => { timer = null; flush(); }, 1500).unref(); };
process.on('exit', () => { if (timer) flush(); });
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(0));

const commands = [
  new SlashCommandBuilder().setName('sticky').setDescription('رسالة ثابتة بآخر الروم').setDMPermission(false)
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addSubcommand(s => s.setName('set').setDescription('ثبّت رسالة بالروم الحالي').addStringOption(o => o.setName('text').setDescription('نص الرسالة').setMaxLength(1500).setRequired(true)))
    .addSubcommand(s => s.setName('remove').setDescription('أزل الرسالة الثابتة من هذا الروم'))
    .addSubcommand(s => s.setName('list').setDescription('الرومات اللي فيها رسالة ثابتة')),
  new SlashCommandBuilder().setName('about').setDescription('معلومات عن البوت'),
];

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages] });
const timers = new Map(), busy = new Set();

const stickyEmbed = text => new EmbedBuilder().setColor(0xfee75c).setDescription(text).setFooter({ text: '📌 رسالة ثابتة' });

async function repost(channel) {
  const s = db[channel.id]; if (!s || busy.has(channel.id)) return;
  busy.add(channel.id);
  try {
    if (s.last) { const old = await channel.messages.fetch(s.last).catch(() => null); if (old) await old.delete().catch(() => {}); }
    const m = await channel.send({ embeds: [stickyEmbed(s.text)], allowedMentions: { parse: [] } });
    s.last = m.id; save();
  } catch (e) { console.error('تعذّر تحديث الرسالة الثابتة:', e.message); }
  finally { busy.delete(channel.id); }
}

async function onCommand(i) {
  if (i.commandName === 'about') return i.reply({ embeds: [new EmbedBuilder().setColor(0x5865f2).setTitle('📌 Sticky Bot v1.0.0').setDescription(`بوت مفتوح المصدر من **LNMX**.\nالمزيد من بوتات ديسكورد والأكواد الجاهزة: ${SITE}`)] });
  if (!i.guild) return;
  const sub = i.options.getSubcommand();
  if (sub === 'set') {
    const me = i.channel.permissionsFor(i.guild.members.me);
    if (!me?.has([PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.EmbedLinks])) return i.reply({ content: '❌ البوت يحتاج صلاحيات: عرض القناة، إرسال الرسائل، تضمين الروابط بهذا الروم.', flags: EPH });
    const old = db[i.channelId];
    db[i.channelId] = { guild: i.guildId, text: i.options.getString('text', true), last: old ? old.last : null }; save();
    await i.reply({ content: '📌 تم تثبيت الرسالة بهذا الروم.', flags: EPH });
    return repost(i.channel);
  }
  if (sub === 'remove') {
    const s = db[i.channelId];
    if (!s) return i.reply({ content: 'ما فيه رسالة ثابتة بهذا الروم.', flags: EPH });
    if (s.last) { const old = await i.channel.messages.fetch(s.last).catch(() => null); if (old) await old.delete().catch(() => {}); }
    delete db[i.channelId]; save();
    return i.reply({ content: '🗑️ تمت إزالة الرسالة الثابتة.', flags: EPH });
  }
  if (sub === 'list') {
    const l = Object.entries(db).filter(([, s]) => s.guild === i.guildId);
    return i.reply({ content: l.length ? l.map(([id, s]) => `<#${id}> — ${s.text.slice(0, 60).replace(/\n/g, ' ')}${s.text.length > 60 ? '…' : ''}`).join('\n') : 'ما فيه رسائل ثابتة بالسيرفر.', flags: EPH, allowedMentions: { parse: [] } });
  }
}

client.on('messageCreate', m => {
  if (!m.guild || m.author.id === client.user.id || !db[m.channelId]) return;
  clearTimeout(timers.get(m.channelId));
  timers.set(m.channelId, setTimeout(() => { timers.delete(m.channelId); repost(m.channel); }, DELAY));
});
client.on('channelDelete', c => { if (db[c.id]) { delete db[c.id]; save(); } });
client.on('interactionCreate', i => {
  if (i.isChatInputCommand()) onCommand(i).catch(e => { console.error(e); if (!i.replied && !i.deferred) i.reply({ content: 'صار خطأ، جرّب مرة ثانية.', flags: EPH }).catch(() => {}); });
});
client.once('ready', async () => {
  await new REST().setToken(process.env.DISCORD_TOKEN).put(Routes.applicationCommands(client.user.id), { body: commands.map(c => c.toJSON()) });
  console.log(`Ready: ${client.user.tag} — more bots & code: ${SITE}`);
});

module.exports = { repost, onCommand, client, DELAY, _db: () => db };
if (require.main === module) {
  if (!process.env.DISCORD_TOKEN) throw new Error('ضع DISCORD_TOKEN في ملف .env');
  client.login(process.env.DISCORD_TOKEN);
}
