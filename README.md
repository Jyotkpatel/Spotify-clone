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

## Project Structure

```text
spotify clone/
├── css/
│   ├── style.css
│   └── utility.css
├── img/
│   └── icons and app images
├── js/
│   └── script.js
├── songs/
│   └── playlist folders
├── favicon.ico
├── index.html
└── README.md
```

## How To Run

This project should be run with a local server so the browser can load playlist files correctly.

1. Open a terminal in the project folder.
2. Start a local server:

```powershell
python -m http.server 5500
```

3. Open this URL in your browser:

```text
http://localhost:5500/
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

## How To Add A New Playlist

1. Create a new folder inside `songs/`.
2. Add a `cover.jpg` image.
3. Add an `info.json` file.
4. Add your audio files.
5. Add the playlist details in `js/script.js` inside the `library` array.

Example `info.json`:

```json
{
  "title": "My Playlist",
  "description": "My favorite songs"
}
```

Example folder:

```text
songs/My Playlist/
├── cover.jpg
├── info.json
└── my-song.mp3
```

## Notes

- The demo beep files are ignored by the player.
- Use real song files for actual music playback.
- Keep file names simple when possible, for example `my-song.mp3`.

## Tech Stack

- HTML
- CSS
- JavaScript
