# Command guide

Use these commands as a starting point. Run `/help` in a server for the current command menu. Use `/help find` to search by name or by a goal. Melancholy's prefix is `!!`; many slash commands also have prefix counterparts, while some features are slash or context menu only. Every prefix command has a short alias, like `!!lb` for `!!leaderboard`, and `!!help <command>` lists its aliases and short forms.

## Start here

| Command | What it opens |
| --- | --- |
| `/home` | Personal shortcuts and daily or work readiness. |
| `/help` | Browsable command categories. |
| `/help find:reminder` | Commands related to a search term or goal. |
| `/profile view` | Your profile card. |
| `/level stats` | Level card and progress, with options for your voice level and nearby ranks; `!!level` opens the same card. |
| `/leaderboard` | Level, voice, balance, charms, and Starlight boards in one panel, with today, this week, and this month views for xp, messages, and voice. |
| `/info user` | Overview, roles, and stats for a member. |
| `/changelogs` | Release notes, with a version menu. |

## Rewards and progression

| Command | What it does |
| --- | --- |
| `/daily` | Claim a daily reward. |
| `/work variant:<activity>` | Complete a built-in or server occupation, or all ready work at once. |
| `/balance view` | View currency balances. |
| `/cooldown` | Check reward and work timers. |
| `/shop browse` | Browse the server, global, level card, and profile card shelves. |
| `/shop inventory` | Use, gift, sell, or equip what you own. `!!shop` does everything `/shop` can. |
| `/starlight view` | See a seasonal profile. |
| `/starlight quests` | Browse daily, weekly, and seasonal quests. |
| `/starlight claim quest:<quest>` | Claim a completed quest reward. |
| `/starlight ranks` | View divisions and thresholds. |

Starlight points, charms, coins, and gems have different uses. The [feature guide](FEATURES.md) explains the main boundaries.

## Community

| Command | What it does |
| --- | --- |
| `/garden` | The server garden: plant seeds, check your plots, and harvest flowers. |
| `/minigame raid` | Attack this week's raid boss with the server. |
| `/quests` | This week's voice quests and rewards. |
| `/capsule write` | Seal a time capsule; `/capsule list` and `/capsule cancel` manage them. |
| `/giveaway start` | Host a giveaway; `end`, `reroll`, `edit`, `cancel`, and `list` manage them. |
| `/family tree` | A picture of your family, or another member's. |
| `/voice lock` | Control the voice room you're in; other subcommands cover unlock, hide, reveal, mute, unmute, limit, rename, trust, untrust, block, unblock, kick, transfer, claim, info, and panel. |

Prefix versions include `!!garden`, `!!raid`, `!!quests`, `!!capsule`, `!!giveaway` (also `!!gw`), `!!voice` (also `!!vc` and `!!room`, like `!!vc limit 4`), and `!!family tree`.

## Birthdays

| Command | What it does |
| --- | --- |
| `/birthday set month:<month> day:<day>` | Save your birthday once for every server. |
| `/birthday view` | Your birthday card, or another member's. |
| `/birthday wish user:<member> message:<text>` | Leave a sealed wish up to 30 days early. |
| `/birthday wishes` | Open your wishes on your birthday for a gem gift. |
| `/birthday upcoming` | The server's birthdays today, this week, this month, and later. |
| `/birthday setup` | Staff: choose an announcement channel and birthday role. |

The prefix version is `!!birthday`, also `!!bday`.

## Music and game stats

| Command | What it does |
| --- | --- |
| `/music link user:<listenbrainz name>` | Connect your ListenBrainz account. |
| `/music browse` | Search songs, artists, and albums with Spotify results, or open the ListenBrainz and Deezer charts. |
| `/music nowplaying` | The song you're playing now. |
| `/music top` | Your top artists, songs, or albums for a period. |
| `/music whoknows` | Who in the server plays an artist, song, or album most. |
| `/music leaderboard` | Linked members ranked by listens. |
| `/music global` | Linked accounts in every server ranked by their plays of an artist. |
| `/music privacy` | Choose whether global rankings show your ListenBrainz name. |
| `/game osu player` | osu! profiles; other subcommands cover recent, best, skills, beatmaps, and rankings. |
| `/game chess`, `/game lichess` | Ratings, recent games, and leaderboards. |
| `/game dota2`, `/game pubg` | Player stats, matches, and scoreboards. |
| `/game steam` | Coming soon: Steam profiles, libraries, recent games, and achievements. |
| `/game genshin`, `/game starrail` | Genshin Impact and Honkai: Star Rail profiles and character builds by UID. |
| `/game zzz`, `/game endfield` | Zenless Zone Zero and Arknights: Endfield profiles and builds by UID. |
| `/game tetrio` | TETR.IO profiles, TETRA LEAGUE, records, and leaderboards. |
| `/game account link` | Link one account per game. |

Prefix versions are `!!music` (also `!!fm`, `!!lf`, `!!listenbrainz`) and `!!game`.

## Discovery and play

| Command | What it does |
| --- | --- |
| `/games` | Dice, choose, ship, trivia, would you rather, higher or lower, word chain, hot potato, story chain, the daily rebus, fortune, caption, and achievement. |
| `/minigame launch` | Open the minigame panel. |
| `/minigame profile` | View your character sheet and party. |
| `/anime series query:<title>` | Search for a series; other subcommands cover characters, studios, and people. |
| `/vndb novel query:<title>` | Look up a visual novel; other subcommands cover characters, producers, staff, VNDB lists, top titles, random picks, and quotes. |
| `/action send` | Send a social action; `/action stats` shows totals. |
| `/image` | Find an image using the available filters. |

## Personal utilities and data

| Command | What it does |
| --- | --- |
| `/afk set` | Set an AFK status. |
| `/reminder list` | View active reminders; use `/reminder create` to make one. |
| `/weather city:<city>` | Current weather and forecast for a city. |
| `/utility timezone set` | Save your timezone, also used for birthdays. |
| `/avatar` | Server avatar, profile avatar, and banner. |
| `/bots` | Every bot in the server with its status and uptime. |
| `/data privacy` | See a summary of stored personal server data. |
| `/data export` | Download personal server data as JSON. |
| `/data delete confirm:DELETE` | Remove eligible personal server data after confirmation. |

## Server management

Staff permissions are required for many of these actions.

| Command | What it does |
| --- | --- |
| `/settings` | Configure enabled server systems. |
| `/voice setup` | Create a join to create hub and turn voice rooms on. |
| `/automation list` | View scheduled server actions. |
| `/protection automod` | Review or configure automatic message protection. |
| `/warn`, `/mute`, `/ban` | Moderation command groups with member and reason options. |
| `/createrole`, `/editrole` | Create or change roles, including icons and gradient colors. |
| `/shop add` | Add an item to the server shop. |
| `/occupations list` | View server-defined jobs; administrators can set or remove them. |
| `/incomerole list` | View recurring role income; administrators can add or remove slots. |
| `/data backup-create` | Save a server configuration snapshot. |
| `/data backup-list` | List available snapshots. |
| `/data backup-diff id:<snapshot>` | Compare a snapshot with current settings. |
| `/data backup-restore id:<snapshot> confirm:RESTORE` | Restore supported settings from a snapshot. |

The command menu also includes context actions on users and messages. Use Discord's Apps menu on a member or message to see the actions currently available to you.
