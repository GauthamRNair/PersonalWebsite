# PersonalWebsite
The source for [gautham.app](https://gautham.app), my personal site. It's plain HTML, CSS and JavaScript styled like a terminal, and it's hosted on Cloudflare Workers.

# Pages
- `/` (`index.html`): `whoami`, a `ps` list of my projects, and contact links
- `/work` (`work.html`): research, UNT Grades, and Daedalus Labs
- `/notes` (`notes.html`): my class notes, served from `notes/`
- `/resume.pdf`: my resume

`script.js` blinks the cursor and animates the cat icon (`Icon1.png` and `Icon2.png`).

# Running locally
The links use clean paths like `/work`, so opening `index.html` straight from your file browser breaks navigation. Serve it with Wrangler(idk what this really does because Cloudflare does it all for me) instead:
```bash
npx wrangler dev
```
Then open the localhost URL it prints.

# Deploying
`wrangler.jsonc` serves the repo folder as static assets. `.assetsignore` keeps the config and `.git` from being uploaded.
```bash
npx wrangler deploy
```

# TODO
 - Add site favicon (maybe a ">" or a terminal cursor)
 - Update resume with the latest info
 - Have cloudflare visitor tracking auto save
 - Different font size for mobile?
 - Switch to webp rather than png?
 - Maybe add a photo of me?
 - Make a new professional email for just recieving any emails.

# Preview
![gautham.app home page](preview.png)

# Credits
- [Ubuntu Mono](https://fonts.google.com/specimen/Ubuntu+Mono) from Google Fonts
- I was also inspired by the TVA Tempad design from the show *Loki*
- I did not use AI for desigining or coding this project. Any AI assistance was purely by Google's AI Overview at the maximum.