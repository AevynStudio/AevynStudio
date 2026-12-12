AEVYN WEBSITE - how it works
============================
Files
  index.html   the website (you rarely need to touch this)
  products.js  ALL your editable info: brand name, email, social links, software list
  downloads/   the real files people download

Edit brand, email and socials  -> open products.js, change the values at the top.
Add a new software            -> in products.js copy one product block, add a comma, edit it.
Update version / size          -> change "version" and "size" in products.js.
Replace a download file        -> put the new file in downloads/ with the SAME name
                                  (or use a new name and update "file" in products.js).
Support .exe / .zip / .dmg     -> any file type works; just point "file" at it.
Big files (over 100 MB)        -> upload to GitHub Releases or Cloudflare R2 and paste the full
                                  https:// link into "file". It works the same.

Deploy (free, easiest)
  Netlify: go to app.netlify.com/drop and drag this whole folder in. Done - you get a link.
  Also works on Vercel, Cloudflare Pages, GitHub Pages (GitHub Pages blocks single files over 100 MB,
  so for the Windows file use an external link as above).
Custom domain: add it in your host's settings.

Preview on your PC: double-click index.html (downloads work too, since the files sit beside it).
