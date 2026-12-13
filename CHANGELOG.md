# Recent changes

This is a short public summary of Melancholy's recent application releases, based on the private project's release notes. Run `/changelogs` in Discord for the full notes. Since 2.15, versions read as v2.15 instead of v2.15.0; patch releases keep their last number.

## 2.25 · More games

`/game` adds Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, Arknights: Endfield and TETR.IO, with Steam coming soon. Genshin Impact and Honkai: Star Rail read a player's in-game showcase by UID through Enka.Network, with profile progress and full character builds: talents or traces, constellations or eidolons, weapon or light cone, artifact or relic sets, total stats and crit value. Zenless Zone Zero shows Inter-Knot level, pinned records and agent builds with mindscape, core skill, W-Engine and drive discs, and Arknights: Endfield shows authority and world level, regional development and operator builds with potential, skills, weapon and gear. TETR.IO shows profiles, TETRA LEAGUE rank and rating with past seasons, 40 lines, blitz, quick play and zen records, and the league top 10 worldwide or by country. All five can be linked with `/game account link`, and 176 new pixel icons, TETR.IO and Zenless Zone Zero rank badges and six logo marks came with them. Every game panel names its data source, and the new games are marked unofficial and not affiliated with Valve, HoYoverse, Hypergryph, GRYPHLINE or TETR.IO.

`/game osu skills` (also `!!game osu sk`) rates an osu! player from their top 100 plays, like osu!skills: aim, speed, stamina, accuracy, precision, reading and memory on osu!, and matching skills for taiko, catch and mania. Each skill is one smooth bar in Melancholy's colors with a star on the strongest, around 1000 being world class, and a loading bar shows while the maps download. osu! player panels gained a skills tab, and every osu! player page keeps the avatar in the header.

## 2.24 · Voice rooms

Voice rooms are a new, ninth system. Join a hub channel and Melancholy opens a voice channel that's yours and moves you in, then posts a pixel banner in its chat with every control and buttons right under it. Owners can lock, hide, or mute the room, raise or lower its member limit, rename it, trust someone to always let them in, block someone to keep them out, kick people, and hand the room over. If the owner leaves, anyone still inside can claim it, and rooms close themselves once everyone leaves. `/voice` and `!!voice` (also `!!vc`, `!!room`) run every control, and `/voice setup` makes a join to create hub in one step. Hubs, the room category, names, the starting limit, and the banner can be changed in `/settings` or on the dashboard. Voice rooms are optional, so they only count toward the five system limit where they're turned on. Leave logs show the joined date with a relative time beside it, and `!!music` no longer answers to `!!lastfm`. Permission changes in channel logs show pixel icons for allowed, denied, back to default, added and removed. The `/vndb` characters list puts original names on the small line under each name, with ages where VNDB has them, and minigame time labels drop minutes once three larger units are shown. On the website dashboard, systems are now a grid of cards with animated pixel switches, every setting got a new pixel style, the currency emoji has a picker with the server's own emojis, and the server list marks the support server.

## 2.23 · Visual novels

`/vndb` (also `!!vndb`, `!!vn`) looks up visual novels from VNDB, with ratings, votes, play time, release dates, developers, languages, platforms and tags, and details and characters tabs with screenshots, related titles and aliases. Characters, developers and staff can be looked up too, from writers and artists to voice actors and the characters they voiced, and every screen has a menu to jump to related titles, characters or credits with a back button. Searches suggest matches as you type. `/vndb user` shows anyone's VNDB list, `/vndb link` connects your own, `/vndb top` lists the highest rated titles by language and length, and `/vndb random` and `/vndb quote` pick a title or a quote. Adult covers, screenshots and tags only show in age-restricted channels, and spoilers stay hidden. Fixed the timed ban check from 2.19 also lifting permanent bans.

## 2.22 · Spotify, Deezer and Wikipedia

Music searches for songs, artists and albums include Spotify results, marked with the Spotify logo, with ListenBrainz listeners and listens. A Deezer top worldwide chart for songs, artists and albums is a pick in the chart menu, and browsing albums without a search opens it. Artist and album details show a short Wikipedia bio, Deezer fan and album counts and similar artists, and fill in missing photos, artwork, release dates, durations, track lists and genres from Spotify, Deezer and Wikipedia. The Spotify button opens the exact song, artist or album when Spotify has it.

## 2.21.1 · Music is back

The music commands run on ListenBrainz, with the same browsing, charts, now playing, profiles, who knows and leaderboards. Link your ListenBrainz account with `/music link` to show up in listener rankings again. Music search puts the best known match first. New `/bots` (also `!!bots`) shows every bot in the server with its status and uptime. Emote, sticker and soundboard lists have their own header icons and show how many slots your boost level allows, uploads say exactly what went wrong, GIF stickers can be uploaded, and valid stickers no longer sometimes fail to upload.

## 2.21 · A warm welcome

The first time someone uses any Melancholy command, a small welcome card shows Melancholy's terms with a single accept button, and accepting saves the day they joined. The card counts how many people have joined so far. Everyone who already used Melancholy is counted as joined from their earliest record and never sees it. After accepting, a prefix command carries on right away, and a slash command asks to be run once more. The "that command doesn't exist" notice for prefix commands disappears after 5 seconds, so chat that starts with the prefix isn't left with clutter.

## 2.20 · Grow together

`/garden` is a garden the whole server grows by chatting and talking in voice. Members plant up to 2 seeds each, from common flowers and a flower for each season to the rare starbloom, and harvests pay coins and boost everyone's chat coins for a day, up to +20%. `/capsule` seals time capsules that open in a month, six months, or a year, in your DMs or for the whole server. `/minigame raid` is a weekly boss the server fights with minigame attacks and chatter, with shared loot for everyone who lands a hit. `/quests` gives three voice quests each week with coin rewards. `/games` added hot potato, story chain, and a daily emoji rebus with streaks, and `/family tree` draws a family from grandparents to grandchildren.

The global shop added five Melancholy perks that work in every server: sprout pass, bargain card, daily ribbon, xp crown, and Melancholy+ with all four. Global items show an animated rarity tag. Also added: the top gardener profile badge and 63 new pixel icons. Automod got faster and easier to set up, level cards show rank, total xp, and messages in three panels, and long voice times read in full. The Melancholy supporter items left the global shop.

## 2.19.1 · Lighter and steadier

Melancholy uses less memory and handles busy moments with lots of image cards more easily. Fixed minigame energy you just spent sometimes coming back at the next refill.

## 2.19 · Giveaways

`/giveaway` runs giveaways that members enter with one button. Hosts set a prize, a length, up to 20 winners, an optional role or level requirement, and a bonus role with up to 10 entries. Winners are drawn on time even after a restart, and anyone who left or lost the needed role is skipped. Hosts can end early, reroll for 30 days, edit, cancel, and list giveaways. Scheduled actions, timed mutes and bans, and unbanning got faster. Fixed timed bans never lifting on their own.

## 2.18.3 · This month, clearer usage

XP and voice leaderboards can be sorted by this month. Usage errors show the full command to type, an example where one fits, and what the symbols mean, and command usage reads more clearly across `!!help`.

## 2.18.2 · Shorter commands, bigger boards

Every prefix command has a short alias, and many options and flags have short forms too. `!!shop` does everything `/shop` can. `/music global` ranks linked Last.fm accounts by their plays of an artist, and `/music privacy` chooses whether your name shows. Voice has its own leaderboard, and boards can be sorted highest to lowest, lowest to highest, this week, or today. Level cards, profiles, and badges got a cleaner look with new pixel icons and country flags. Fixed voice time being lost when moving between channels.

## 2.18.1 · Games that follow the chat

`/music top` and `!!music top` work without a username, using your linked Last.fm account. Would you rather and word chain move to the bottom of the chat when they update after new messages. Fixed word chain making other players wait while someone had the add a word form open.

## 2.18 · Birthdays

`/birthday` keeps one birthday across every server, celebrated from midnight in your own timezone. Birthday cards show the countdown, the age you're turning, your zodiac sign, birthstone, birth flower, and birthday twins in the server. Friends can leave sealed wishes up to 30 days early. On the day, opening them gives a gem gift that grows with every wish, while your cake grows from a cupcake to a towering party cake. Servers can announce birthdays and give a birthday role for the day.

Voice leveling added a second level track beside message xp, up to level 100, with voice xp for every 2 minutes spent talking with others. Also added: `!!level` as a prefix version of the level card, with admin xp changes, and `!!games` with every `/games` game plus shortcuts like `!!dice` and `!!wyr`. Level up messages became a minimal panel that no longer pings level roles. XP and message counts got new pixel icons.

## 2.17.1 · Melancholy everywhere

Thirteen commands, including `/game`, `/music`, `/anime`, `/weather`, and `/avatar`, work through a user install in DMs, group chats, and servers Melancholy isn't in. osu! beatmaps can show the map's top 5. `/music leaderboard` ranks linked server members. Social actions, `/info user` badges, weather, and many utility panels got pixel icons and compact layouts. All icons became the bot's own application emojis.

## 2.17 · Game stats

`/game` shows stats for osu!, Chess.com, Lichess, Dota 2, and PUBG: profiles, recent and top plays, ratings, matches, scoreboards, and leaderboards. Members can link one account per game. The game panels added 95 pixel icons.

## 2.16 · Last.fm and anime icons, and a new welcome

`/music nowplaying` shows the song you're playing now. The music profile was redesigned, and who knows works for songs and albums. Music and anime panels got matching animated pixel icons. The message Melancholy sends when it joins a server was rewritten. The minigame weapon system was removed.

## 2.15 · Reworked info commands

`/info app`, `server`, `role`, and `user` became compact panels. `/editrole` was added for staff. Profile badges, charm hearts, and activity tiers got animated pixel art. The minigame skills system was removed.

## 2.14 · Reworked server logs

Server logs became compact panels that show exactly what changed. Bulk deletes attach a transcript, join logs flag new accounts, and leave logs show kicks. Logs can no longer ping members or roles. 2.14.1 added new coin and gem icons.

## 2.13 · Shop rework

The shop split into server, global, level card, and profile card shelves under `/shop browse`, with item pages, ratings, and bulk buying. New item types include temporary roles, xp boosters, mystery boxes, work refreshes, redeemables, and collectibles. 2.13.1 added loading screens, pixel icons, a complete-all-work option, and redesigned work and cooldown panels.

## 2.12 · Pixel-art cards

All leaderboards moved into one `/leaderboard` image card with a podium. The minigame, level card, and profile card were redrawn as pixel-art cards. `/changelogs` gained a version menu.

## 2.11 · Last.fm music

`/music` added Last.fm browsing, charts, recent scrobbles, and personal top charts. 2.11.1 improved performance in busy servers. 2.11.2 added account linking, who knows, and prefix shorthands.

## 2.10.4 · Role creation

`/createrole` accepts many color formats and gradient or holographic role colors where the server supports them.

## 2.10.3 · Level stats UI update

Level stats opens with a level card and an option to show an extended card with nearby ranked members.

## Earlier

2.10.2 added seven social actions. 2.10.0 and 2.10.1 expanded and sped up anime search. 2.9.9 added `/home` and `/help find`. 2.9.8 added guild jobs and role income. 2.9.6 updated AFK and Starlight.
