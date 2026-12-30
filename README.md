# #thegoatedwebsiteofalltime

A basic program that acts as a personal database for:

- **College applications**
- **Internship applications**
- **Financial aid** (FAFSA, scholarships, grants, …)
- **My Portfolio** — document past projects, research papers,
  extracurriculars, past internships, awards, and other accomplishments,
  with photos, so they're ready for college applications

## Features

Decorated like The Kindred Project test site: paper-white and warm-paper
backgrounds with a dotted texture, Kindred blue (#79a7d8) with soft shadows and tape details, dashed rules, Instrument Serif headings,
Caveat handwritten accents, IBM Plex Mono labels, and DejaVu Serif body
text. Buttons and checklists use a blue scribble theme: hand-drawn
wobbly blue-ink outlines, solid blue fills on primary buttons,
notebook dashed lines under checklist items, a sketched checkbox with
a scribbled check, a wavy blue strikethrough on finished items, and a
hatched progress bar.

- **Main Page** — **My Portfolio** is the main feature: a large
  full-width widget at the top (blue gradient, no border) with your
  achievement count, category counts, an add button, and your latest
  achievements as photo cards. Under it are the only other widgets:
  **Next deadline**, **Checklist progress**, **Applications tracked**
  (total plus per-section counts), and **Quick add**. Clicking a widget
  item jumps to its page.
- **Collapsible sidebar menu** — Main Page, College Applications, Internship
  Applications, and Financial Aid pages, with **My Portfolio** at the
  bottom. Click the ◀/▶ button to collapse the menu to an icon rail
  (your preference is remembered). Each page is its own database, with
  fields tailored to that section (e.g. major for colleges, role for
  internships, amount/type for aid), and the sidebar shows how many
  items each page holds.
- **My Portfolio page** — add projects, research papers,
  extracurriculars, past internships, awards/accomplishments, and
  volunteering, each with a date, organization/role, description, link,
  and an uploaded photo of the accomplishment. Photos are automatically
  shrunk before saving so browser storage doesn't fill up. Filter by
  category to pull up exactly what an application asks for.
- **Sticky notes slide-out tab** on the right edge of the screen — click
  it and a drawer slides out where you can add notes, type in them,
  change their color with preset swatches or a full RGB color wheel
  (any color; text automatically switches dark/white for readability),
  and delete them. Notes are saved per page. Drag a note by its
  "Drag to page" handle to stick it anywhere on its page (or click the
  handle); drag it around the page to move it, edit it in place, and
  use Return to put it back in the drawer. Its position is saved.
- **Language toggle (test function)** — open **Settings** at the bottom
  of the sidebar and switch the whole site between English and Spanish.
  The choice is remembered; your saved data is not rewritten (statuses
  are translated for display only, and new starter checklists are
  created in the selected language).
- **Import from Common App** — on the College Applications page, click
  **Import from Common App**, then copy your college list from Common
  App's My Colleges page and paste it in. The site reads the college
  names (plus deadlines, decision plans, and submitted/in-progress
  status when they're in the copied text), shows a preview to check,
  skips colleges already on your page, and adds the rest with starter
  checklists. A plain one-college-per-line list works too, and nothing
  is sent anywhere — parsing happens in your browser. (Common App only
  syncs lists directly with approved partner platforms, so pasting is
  the way in for a small app like this.)
- **Application checklists** — every application gets its own checklist.
  New applications can start with a starter checklist for their section;
  add your own items, check them off, and watch the progress bar.
- **Deadlines** with "days left" labels, overdue highlighting, and a
  dashboard showing what's due in the next 14 days.
- **Search, filter by status, and sort** (deadline / name / progress).
- **Sample data** button on the empty state, so you can see it in action.
- **Export / import** your data as JSON for backup or moving devices.
- Data is stored in your browser's `localStorage` — no account or server.

## Run it

No build step or dependencies. Either:

- Open `index.html` directly in a browser, or
- Serve the folder (e.g. in a GitHub Codespace):

  ```bash
  python3 -m http.server 8000
  ```

  then open the forwarded port 8000.

## Files

| File         | What it is                        |
|--------------|-----------------------------------|
| `index.html` | Page structure                    |
| `styles.css` | Styling                           |
| `app.js`     | All app logic and data handling   |
| `ROADMAP.md` | Plan for publishing with accounts |

## Ideas to extend

- User accounts + a real database (so data syncs across devices)
- Email/push deadline reminders
- Essay draft storage per college
- A calendar view of all deadlines

## Publishing

This is currently a tester: data is saved in the visitor's browser only.
See [ROADMAP.md](ROADMAP.md) for the plan to publish it as an application
with user accounts, sign-in, and synced, saveable progress.
