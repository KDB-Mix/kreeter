# Kreeter

<img width="640" height="640" alt="Kreeter logo" src="https://github.com/user-attachments/assets/8831bb0b-6bfb-4e15-a030-8c28270c4ead" />

A slack bot made to greet on my slack channel on hack club
Made for Advent

___
- To run it, clone it with `git clone https://github.com/KDB-Mix/kreeter`, then open your terminal in the new file
- Make sure you have nodejs installed, then run `npm install` to install dependecies
- Add the required env parameters to a new file called `.env`: `SLACK_BOT_TOKEN`, `SLACK_BOT_SIGNINGSECRET`, `CHANNEL_ID`. `PORT` is optional
- Run `npm dev`
- Run `npm run build`
- Run `npm start` to start the compiled file
- This will start it in the port you put in `PORT` in `.env` file, it defaults to port `3000`
- The link to put in the slack api app is `https://your-host-link/slack/events`
