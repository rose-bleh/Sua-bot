import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        console.log("Member joined channel");
        if(event.channel === process.env.CHANNEL_ID) {
            console.log("Member joined the channel (after if)");
            await say(`<@${event.user}>, hi.`);
        }
    });
    app.command('/sing', async ({ command, ack, respond }) => {
    // Acknowledge command request
    await ack();

    await respond(`Listen to "Ruler of my Heart" or "Unknown" if you want to hear my voice.`);
    });
     app.message('mizi', async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`stop <@${message.user}>, shes mine`);
    }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("Your Slack bot is running!");
})();
