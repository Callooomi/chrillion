# Chrillion 🎅🐧

A Christmas party game for a TV and phones. Everyone answers the same prompt; the rarer your valid answer, the more points (1 for the obvious, 6 for a Chrillion).

- `index.html` – the whole game (host screen + phone screen)
- `prompts.js` – the 10 prompts and their hidden answer lists. **Edit this to change prompts.**
- `elf.html` – Elf on the Shelf, the turn-by-turn elimination finale (open `/elf.html`)
- `elf-prompts.js` – its categories and answer lists (the 10 Chrillion prompts are added too)
- `peerjs.min.js`, `qrcode.js` – free libraries the game uses (PeerJS 1.5.4, qrcode-generator 1.4.4)

Phones talk straight to the TV laptop over your wifi using PeerJS's free public matchmaking server. No accounts or backend needed.

## Host it free on GitHub Pages
1. Make a new **public** repo called `chrillion` and upload these files (or push this folder).
2. Settings → Pages → Source: Deploy from a branch → `main` / root → Save.
3. After a minute, open `https://<your-username>.github.io/chrillion/` on the TV laptop and press **Host on the TV**.
