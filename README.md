# Application HQ

A basic program that acts as a personal database for:

- 🎓 **College applications**
- 💼 **Internship applications**
- 💰 **Financial aid** (FAFSA, scholarships, grants, …)

## Features

- **Sidebar menu with three pages** — College Applications, Internship
  Applications, and Financial Aid. Each page is its own database, with
  fields tailored to that section (e.g. major for colleges, role for
  internships, amount/type for aid), and the sidebar shows how many
  applications each page holds.
- **Sticky notes slide-out tab** on the right edge of the screen — click
  it and a drawer slides out where you can add notes, type in them,
  change their color, and delete them. Notes are saved per page.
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

## Ideas to extend

- User accounts + a real database (so data syncs across devices)
- Email/push deadline reminders
- Drag-and-drop sticky notes
- Essay draft storage per college
- A calendar view of all deadlines
