# Launch Dept. website

Plain HTML + one stylesheet + a tiny script. No framework, no build step needed to deploy.
Everything that gets published is inside the **`public/`** folder.

```
public/
  index.html        Home page (hero, services, work, contact form)
  team/index.html   Team page  ->  launch-dept.com/team/
  styles.css        Compiled styles (generated; don't edit by hand)
  main.js           Mobile menu, footer year, Team page motion, contact form
  assets/           Logo, photos, fonts
src/styles.css      Brand colors, fonts and animations (source of styles.css)
src/originals/      Original uploaded photos (not published)
netlify.toml        Netlify settings (publish folder = public, no build command)
```

## Everyday edits

- **Change text:** open the `.html` file on GitHub, click the pencil, edit, then "Commit changes". Netlify redeploys by itself in about a minute.
- **Add a team member:** open `public/team/index.html`, find the `TEMPLATE` comment, copy the block, paste it above the comment, fill in the name, titles, bio and skills, and upload the photo to `public/assets/`. One person shows as a full-width card; two or more sit side by side.
- **Brands ticker on the Team page:** the names come from Jasmine's bio. If you change the bio, change the ticker too (it appears twice in the file: set 1 and set 2).
- **Change a nav link or the footer:** these are repeated in `index.html` and `team/index.html`. Edit both.
- **Add or change a project:** copy one `<a ... class="group block ...">` card in the Work section of `index.html`.

## If you change colors, fonts, or add new styling classes

```
npm install        (first time only)
npm run build:css  (rebuilds public/styles.css)
```
Commit the updated `public/styles.css` with your changes. Brand colors live at the top of `src/styles.css`.

## Going live as a brand-new site that matches GitHub

**1. New GitHub repository (this becomes the one source of truth)**
- GitHub > New repository > name it `launch-dept-site` > do not add a README > Create.
- Click "uploading an existing file". Unzip this project and drag everything *inside* the folder (so `public/` and `netlify.toml` sit at the top level of the repo, not inside another folder). Commit to `main`.

**2. New Netlify project from that repo**
- Netlify > Add new project > Import an existing project > GitHub > `launch-dept-site`.
- Branch `main`. Build command: leave blank. Publish directory: `public`.
- Test the temporary `.netlify.app` link: both pages, phone and desktop, and send a test message through the form. Check Forms in Netlify and add your notification email (Forms > Form notifications).

**3. Move launch-dept.com**
- First, look at where your DNS lives (Domain management in the old project). Email such as hello@launch-dept.com depends on the MX records there. Don't delete or change those.
- Old project: Domain management > remove `launch-dept.com`. New project: Domain management > Add a domain > `launch-dept.com`, and follow the steps Netlify shows (HTTPS turns on automatically). Do this at a quiet time; there may be a few minutes of downtime.
- Don't delete the old project yet. If something looks wrong, re-add the domain to it to roll back.
- Afterwards, check https://launch-dept.com and https://launch-dept.com/team/, and send one more test message.

**4. Keep GitHub and the live site matching from now on**
- Change the site only by changing GitHub. Never drag-and-drop deploys or "agent" publishes into the live project.
- Check any time: Netlify > Deploys. The published deploy should show `main@` and a commit code. If it does, the live site is exactly what is in GitHub.
- To try bigger changes safely, make a branch or pull request. Netlify builds a Deploy Preview link without touching the live site.

**5. Clean up (a few weeks later)**
- Once the new site is stable, delete the old Netlify project and archive the old GitHub repository. The old project still holds public copies of two old image files that show a former team member (`team-structure.png`, `one-pager.jpg`); deleting it removes them for good.
