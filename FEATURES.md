# Features

Melancholy brings member activities and server tools into one Discord bot. Feature availability follows each server's configuration and the permissions of the person using it.

## For members

### Profiles and progress

Profiles bring together activity, badges, charms, and personal details on a pixel-art profile card. Level cards show message progress, with a view that adds your voice level and an extended view of nearby ranked members. Stats cover activity such as messages and voice time. Members can choose whether to show their charm collection.

Voice leveling is a second level track beside message xp, up to level 100. Members earn voice xp for time spent talking with others, so it needs someone else in the channel, and deafened members, the AFK channel, and ignored leveling channels earn nothing. Voice xp also counts toward global profile xp.

One `/leaderboard` card covers levels, voice, balances, charms, and Starlight. XP, messages, voice rank, and voice time can be ranked for today, this week, this month, or all time, and any board can be read from the highest or lowest rank.

Starlight adds seasonal divisions and quests. Daily, weekly, and seasonal quest pages have separate views. It is a progression score, not a currency for purchases.

### Economy

Members can claim daily rewards, complete work activities, inspect balances and cooldowns, transfer currency, and use the shop. The shop has server, global, level card, and profile card shelves, with item types such as temporary roles, xp boosters, mystery boxes, and collectibles. Melancholy perks on the global shelf, such as a third garden plot, 10% off server shops, bigger daily rewards, and more xp, are bought once with gems and work in every server. Server coins stay with the server; gems are tied to the account. Built-in work can award gems once per activity cooldown across servers. Server staff can add custom occupations and configure recurring income for selected roles.

### Community activities

`/garden` opens a 12 plot garden the whole server grows with sunlight from chatting and talking in voice. Members plant up to two seeds each (common flowers, a flower for each season, and the rare starbloom), and harvests pay coins and boost everyone's chat coins for a day, up to +20%. `/minigame raid` is a weekly boss the server fights together with minigame attacks and chatter, with gold, minigame xp, and a starbloom seed for everyone who lands a hit. `/quests` gives three voice quests each week with coin rewards and a bonus for finishing all three. `/capsule` seals a message that opens in a month, six months, or a year, in your DMs or for the whole server.

### Voice rooms

Members join a hub channel to get a voice channel of their own. Melancholy moves them in and posts a pixel banner in the room's chat showing every control, with buttons under it. Owners can lock the room so only trusted members join, hide it, mute everyone but trusted members, change the member limit, rename it, trust or block members, kick people, and transfer the room. Anyone still inside can claim a room after its owner leaves, and empty rooms close on their own. `/voice` runs the same controls from anywhere in the server.

### Giveaways

Members enter giveaways with one button and can check their entries and chance of winning. Hosts choose a prize, length, and up to 20 winners, and can require a role or level and give a bonus role extra entries. Winners are drawn on time even after a restart, and members who left or lost the needed role are skipped. Hosting needs Manage Server or Manage Events.

### Birthdays

Each member keeps one birthday across every server, celebrated from midnight in their own timezone. Birthday cards show the countdown, zodiac sign, birthstone, birth flower, and birthday twins. Friends can leave sealed wishes up to 30 days early, and opening them on the day gives a gem gift that grows with each wish.

### Music and game stats

Music runs on ListenBrainz and covers browsing, charts, now playing, personal top charts, a music profile, and server rankings such as who knows and the music leaderboard. Searches for songs, artists, and albums mix in Spotify results, and a chart menu switches to Deezer's top worldwide songs, artists, and albums. Artist and album details add a short Wikipedia bio, Deezer fan counts, similar artists, and artwork, release dates, and track lists from Spotify when other sources have none. Music moved from Last.fm to ListenBrainz in 2.21.1, so members link their ListenBrainz account again; ListenBrainz can import Last.fm history. `/music global` ranks linked accounts across every server by their plays of an artist, and `/music privacy` chooses whether your name shows there. Game stats cover osu!, Chess.com, Lichess, Dota 2, PUBG, Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, Arknights: Endfield, and TETR.IO, with Steam coming soon and account linking so player lookups work without typing a name. osu! players get skill ratings like osu!skills on every ruleset, Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, and Arknights: Endfield show full character builds from a player's showcase through Enka.Network, and TETR.IO covers TETRA LEAGUE, records, and leaderboards. Each panel names its data source, and the unofficial ones say they are not affiliated with the game.

### Things to do

Melancholy includes social actions, reputation, family with a pixel family tree, `/games` (dice, ship, trivia, word chain, hot potato, story chain, a daily emoji rebus, and more), and a minigame with characters, training, hunting, inventory, a shop, and gacha. Anime search covers series, characters, studios, and people, with richer details where the connected services provide them.

### Visual novels

`/vndb` looks up visual novels, characters, developers, and staff from VNDB, with ratings, votes, play time, release dates, languages, platforms, spoiler-free tags, screenshots, and related titles. Every screen links on to related titles, characters, or credits. Members can link a VNDB account to show their list, browse the highest rated titles by language and length, roll a random title, or share a quote. Adult covers, screenshots, and tags only show in age-restricted channels.

### Everyday utilities

`/home` gathers common personal actions and reward readiness in one panel. `/help find` accepts a command name or a short goal such as `earn money`. Members can set AFK status, create reminders, see every bot in the server with `/bots`, check weather and timezones, browse image, font, quote, and color tools, and use context menu actions on messages or users. Every prefix command has a short alias, and a usage error shows what to type, with an example where one fits.

### First use

The first command anyone runs shows a small welcome card with Melancholy's terms (be kind, play fair, and what data is kept) and one accept button, along with how many people have joined. Accepting records the day they joined Melancholy. People who already used Melancholy before the card existed are counted from their earliest record and never see it.

### Use it anywhere

Fifteen commands, including `/game`, `/music`, `/anime`, `/vndb`, `/weather`, `/avatar`, and `/birthday`, work through a user install in DMs, group chats, and servers Melancholy isn't in. Melancholy's pixel icons are its own application emojis, so they appear even where external emojis are disabled.

## For server staff

- Moderation commands cover warnings, bans, kicks, mutes, and bulk message management.
- Configurable logs record server and moderation events and show exactly what changed.
- Settings and protection tools support moderation rules, automation, welcome and verification flows, and other server behavior.
- Role tools create and edit roles, including icons and gradient colors where available.
- Voice xp can be turned on or off, with its own xp range and cooldown.
- Birthday announcements and a birthday role can be set per server.
- Voice rooms can be set up with `/voice setup`, with hub channels, a room category, a name template, a starting member limit, and the control banner set in `/settings` or on the dashboard. Staff with Manage Channels can control any room.
- Giveaways can be hosted in any channel, with entry requirements, bonus entries, rerolls, and edits.
- Economy tools include a server shop, custom occupations, and scheduled income for selected roles.
- Configuration snapshots let authorized staff save, compare, and restore supported settings.
- The website dashboard turns systems on and off from a grid of cards and edits every setting, with an emoji picker for the currency that includes the server's own emojis.
- Activity views help staff see how active the server and its members are.

## Personal data controls

`/data privacy` summarizes personal server data. `/data export` downloads a JSON copy. `/data delete` requests removal of eligible personal server data and requires an explicit confirmation value. These actions are available through the bot; this public repository stores no user data.

For a command starting point, see [the command guide](COMMANDS.md). The live `/help` menu reflects the commands and permissions available in your server.
