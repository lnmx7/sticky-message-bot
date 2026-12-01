# Sticky Message Bot

> Keeps a message pinned at the bottom of a channel: whenever someone posts, the bot deletes its old copy and reposts it below. Perfect for channel rules, an important link or a notice. Bursts are batched with a 3-second delay to respect Discord rate limits, and it never pings anyone.

[🌐 Live page / صفحة المشروع](https://ahmadds.qzz.io/w/sticky-message-bot) · [⬇️ Download / تحميل](https://ahmadds.qzz.io/files/sticky_bot.zip)

**Version:** 1.0.0  
**Language:** JavaScript  
`Discord` `Bot` `JavaScript` `Node.js` `discord.js` `Slash Commands` `Dark Studio` `Sticky` `Moderation` `Utility` `Messages`

## 🚀 Setup
1. Download the project and extract it, then install Node.js (18 or newer) on your PC, or make sure it's on your hosting
2. Create a bot in the Discord Developer Portal and copy its token
3. Invite it to your server with the `bot` and `applications.commands` scopes
4. Set the token in `DISCORD_TOKEN` (no special intents needed)
5. Open a terminal in the project folder, then install the packages with the {{Install packages command}}
6. Start it with the {{Run command}}
7. Give the bot View Channel, Send Messages and Embed Links
8. In the target channel run `/sticky set` with your text (needs Manage Messages)
9. `/sticky remove` to clear it and `/sticky list` to see channels

```bash
# Install packages command
npm install
# Run command
node index.js
```

## 🚀 طريقة التشغيل
1. نزّل المشروع وفك الضغط عنه، وثبّت Node.js (الإصدار 18 أو أحدث) على جهازك أو تأكد إنه مثبت على الاستضافة
2. أنشئ بوتًا من Discord Developer Portal وانسخ التوكن
3. ادعُ البوت للسيرفر بصلاحيتي `bot` و`applications.commands`
4. أضف التوكن إلى `DISCORD_TOKEN` (ما يحتاج Intents خاصة)
5. افتح الـ cmd داخل مجلد المشروع، ثم نزّل الحزم عن طريق {{أمر تثبيت الحزم}}
6. شغّل المشروع عن طريق {{أمر التشغيل}}
7. أعطِ البوت صلاحيات: عرض القناة، إرسال الرسائل، تضمين الروابط
8. بالروم المطلوب اكتب `/sticky set` مع نص الرسالة (يتطلب صلاحية إدارة الرسائل)
9. `/sticky remove` للإزالة و `/sticky list` لعرض الرومات

## 📝 بالعربي

**بوت الرسالة الثابتة (Sticky)**

يخلي رسالة ثابتة دايماً بآخر الروم: كل ما أحد يرسل رسالة جديدة يحذف البوت نسخته القديمة وينزّلها من جديد تحتها. مناسب لقوانين الروم أو رابط مهم أو تنبيه. يجمّع الرسائل المتتالية بتأخير 3 ثواني حتى لا يتعدى حدود ديسكورد، وما يرسل أي منشن.

---
Made with ❤️ — more projects at https://ahmadds.qzz.io

📦 [All versions / كل الإصدارات](https://github.com/lnmx7/sticky-message-bot/releases)
