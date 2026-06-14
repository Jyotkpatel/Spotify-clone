# Spotify Clone

A simple Spotify-style web music player built with HTML, CSS, and JavaScript. It shows playlist cards, loads songs from local playlist folders, and includes basic music controls like play, pause, next, previous, seek, and volume.

## Features

- Spotify-inspired responsive layout
- Playlist cards with cover images and descriptions
- Song list for the selected playlist
- Play, pause, next, and previous controls
- Seekbar and song timer
- Volume and mute controls
- Mobile sidebar menu

## How To Run

This project should be run with a local server so the browser can load playlist files correctly.

1. Open a terminal in the project folder.
2. Start a local server:

```powershell
python -m http.server 5500
```

## How To Add Songs

Add real audio files inside any playlist folder in `songs/`.

Example:

```text
songs/ncs/my-song.mp3
songs/Diljit/song-name.mp3
songs/karan aujla/track-name.mp3
```

Supported formats:

- `.mp3`
- `.wav`
- `.ogg`

After adding songs, refresh the browser. The songs will appear in the playlist list when you click that playlist card.


## Notes

- The demo beep files are ignored by the player.
- Use real song files for actual music playback.
- Keep file names simple when possible, for example.

## Tech Stack

- HTML
- CSS
- JavaScript
