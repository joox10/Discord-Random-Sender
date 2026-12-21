# Discord Random Sender

A lightweight Node.js script built with `discord.js-selfbot-v13` that runs multiple Discord accounts simultaneously to generate and send random bilingual (Arabic & English) sentences to target channels using smart randomized delays.

## Features

- **Multi-Account Support:** Run multiple tokens simultaneously from a single `.env` file (`TOKENS`).
- **Multi-Channel Targeting:** Randomly picks a target channel from a configurable list (`CHANNEL_IDS`).
- **Smart Randomized Delays:** Uses variable wait times between `MIN_DELAY` and `MAX_DELAY` instead of a fixed interval.
- **Typing Simulation:** Triggers `sendTyping()` briefly before sending each message.
- **Duplicate Prevention:** Tracks the last 5 sent messages per account to avoid immediate repetition.
- **Bilingual Word Pools:** Randomly alternates (50/50 chance) between Arabic and English word lists to build 5–9 word sentences.
- **Staggered Startup & Error Handling:** Launches accounts with a short delay between each login and handles unhandled rejections gracefully.

## Prerequisites

- [Node.js](https://nodejs.org/) (v16.9.0 or higher recommended)
- Required npm packages: `discord.js-selfbot-v13` and `dotenv`

## Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/joox10/discord-random-sender.git](https://github.com/joox10/discord-random-sender.git)
   cd discord-random-sender
   ```

2. Install dependencies:
   ```bash
   npm install discord.js-selfbot-v13 dotenv
   ```

## Configuration

Create a `.env` file in the root directory and configure your variables:

```env
TOKENS=TOKEN_1,TOKEN_2,TOKEN_3
CHANNEL_IDS=CHANNEL_ID_1,CHANNEL_ID_2
MIN_DELAY=30000
MAX_DELAY=90000
```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `TOKENS` | Comma-separated Discord account tokens. | Required |
| `CHANNEL_IDS` | Comma-separated target Discord channel IDs. | Required |
| `MIN_DELAY` | Minimum delay between messages per account (in ms). | `30000` (30s) |
| `MAX_DELAY` | Maximum delay between messages per account (in ms). | `90000` (90s) |

> **Security Note:** Never commit or share your `.env` file. Add `.env` to your `.gitignore`.

## Usage

Start the script:
```bash
node index.js
```

Once running, the console will log:
- `[Account #1] Logged in as <username>#<discriminator>!`
- `[Account #1 | <username>#<discriminator>] SENT (<channelId>): <generated message>`

## Disclaimer

This project is intended for educational and personal testing purposes only. Using user tokens (self-bots) and sending automated messages violates Discord's Terms of Service and may result in rate limits, account limitations, or permanent suspension. Use at your own risk.

## License & Author

- **Author:** [joox.10](https://github.com/joox10)
- **Copyright © 2026 joox.10.** All rights reserved.
