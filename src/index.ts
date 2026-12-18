import { App } from "@slack/bolt";
import { event } from "@tauri-apps/api";
import { config } from "dotenv";

config()

const GREET_SEND_STRINGS = [
    "Hello",
    "Welcome",
    "Hey"
]

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_BOT_SIGNINGSECRET,
});

(async() => {
    app.event("member_joined_channel", async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID){
            const index: number = Math.floor(Math.random() * GREET_SEND_STRINGS.length);
            await say(`${GREET_SEND_STRINGS[index]} <@${event.user}> 👋`)
        }
    })

    app.event("app_mention", async ({event, say}) => {
        if (event.text.replace(/[,. \s]/g, "").replace("<@U0CU1QE5X2Q>", "").toLowerCase() === "hello"){
            const index: number = Math.floor(Math.random() * GREET_SEND_STRINGS.length);
            await say(`${GREET_SEND_STRINGS[index]} <@${event.user}> 👋`)
            await app.client.reactions.add({
                channel: event.channel,
                timestamp: event.ts,
                name: "hii"
            })
        }
    })

    app.command("/greet", async ({command, ack, say}) => {
        await ack();

        const index: number = Math.floor(Math.random() * GREET_SEND_STRINGS.length);
        await say(`${GREET_SEND_STRINGS[index]} ${command.text} 👋`);
    })

    app.command("/say", async ({command, ack, say}) => {
        await ack();

        await say(`${command.text}`);
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info("Slack bot running");
})();
