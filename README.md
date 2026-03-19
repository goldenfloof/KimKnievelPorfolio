# Kim Knievel — Communications Portfolio

A clean, self-contained portfolio site built with HTML, CSS, and vanilla JavaScript.
No build tools, no dependencies, no frameworks — just three files.

---

## Files

```
kim-portfolio/
├── index.html   ← All content and structure
├── style.css    ← All styles
├── script.js    ← Expand/collapse interaction
└── README.md    ← This file
```

---

## How to deploy on GitHub Pages (free, takes 2 minutes)

1. **Create a new GitHub repository**
   - Go to github.com → New repository
   - Name it anything (e.g. `portfolio` or `kim-knievel-portfolio`)
   - Set to **Public** (required for free GitHub Pages)
   - Click **Create repository**

2. **Upload the files**
   - On your new repo page, click **Add file → Upload files**
   - Drag in `index.html`, `style.css`, `script.js`
   - Click **Commit changes**

3. **Enable GitHub Pages**
   - Go to **Settings → Pages**
   - Under "Source", select **Deploy from a branch**
   - Branch: `main` / Folder: `/ (root)`
   - Click **Save**

4. **Your site is live**
   - GitHub will give you a URL like: `https://yourusername.github.io/portfolio`
   - It usually goes live within 1–2 minutes

---

## How to add the Old Navy video

Once your video is uploaded to YouTube (can be set to **Unlisted** so only people with the link can watch):

1. Open `index.html` in any text editor
2. Find the comment block that says:
   ```
   <!-- TO ADD YOUR VIDEO: ... -->
   ```
3. Inside the `<div class="video-wrap">` block, **replace** this:
   ```html
   <div class="video-placeholder">
     <div class="video-placeholder-icon" aria-hidden="true"></div>
     <p>Old Navy offsite — video coming soon</p>
   </div>
   ```
   **With this** (swap in your actual YouTube video ID):
   ```html
   <iframe
     width="100%" height="100%"
     src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
     title="Old Navy Leadership Offsite"
     frameborder="0"
     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
     allowfullscreen
     style="position:absolute;inset:0;width:100%;height:100%">
   </iframe>
   ```

4. To find your YouTube video ID: it's the part after `?v=` in the URL.
   e.g. `https://www.youtube.com/watch?v=`**`dQw4w9WgXcQ`**
   → Your embed URL would be: `https://www.youtube.com/embed/dQw4w9WgXcQ`

5. Save the file, re-upload to GitHub, and the video will appear embedded.

---

## Privacy note

If you'd prefer the portfolio not to be indexed by Google, you can keep it unlisted
by **not sharing the URL publicly** — GitHub Pages sites are technically public but
won't be found unless someone has the direct link.

For additional privacy, you can add a `robots.txt` file:
```
User-agent: *
Disallow: /
```
