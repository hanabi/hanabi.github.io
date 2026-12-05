# AGENTS.md

This is the documentation website for the H-Group, a group that plays the card
game Hanabi.

## Discord links

When the user gives you a Discord link, read the messages through the Discord
API with the bot token in `DISCORD_TOKEN`. Send it as
`Authorization: Bot $DISCORD_TOKEN`. For example, for a link to
`https://discord.com/channels/<guild>/<channel>/<message>`, fetch
`https://discord.com/api/v10/channels/<channel>/messages/<message>`. If
`DISCORD_TOKEN` is empty, read it from `~/.env`. Do not print or commit the
token.
