# ⏳ Time Dungeon

**Live site:** _add your Vercel link here_

Time Dungeon is a study app that turns focus time and finished tasks into points you spend
on gear for your character. It is for college students and professionals who do a lot of
sit-down work and want a little game to keep them going.

![Time Dungeon running](screenshot.png)
<!-- Take a screenshot of the dashboard, save it as screenshot.png in this folder. -->

## Run it locally

```
git clone https://github.com/clyde-cartee/Milestone.git
cd Milestone
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## API

[JSONPlaceholder](https://jsonplaceholder.typicode.com/) `/todos` supplies the sample tasks on
the Tasks page ("Quest board"). It is free and needs no key or setup.

## How the game works

| Question | Answer |
| --- | --- |
| How are points earned? | 1 point per full minute of focus, paid when you press **Finish**. A task pays 10 points when completed. |
| Pause, cancel, reload? | Pause stops the clock and Resume continues. Cancel pays nothing. A reload resets everything (no saving yet). |
| No repeat points? | Each task has a `rewarded` flag. Once it is true, the task never pays again. |
| Upgrades? | Iron Sword (20), Oak Shield (40), Hero's Cape (60). Each can be bought once and shows on the hero. |

All the numbers live in `src/data/rules.js`.

## Where things live

```
src/
  main.jsx            Starting point: router + game state wrap the app
  App.jsx             The route map: one Route per screen
  GameContext.jsx     Shared game state: points, tasks, gear, sessions, the timer
  index.css           All styles, in numbered sections
  data/
    rules.js          Point values and the default goal
    upgrades.js       The gear you can buy
  components/
    AppLayout.jsx     Header, nav, points badge, Outlet for /app pages
    Character.jsx     The hero, drawn with CSS, wearing owned gear
    FocusTimer.jsx    Start / Pause / Finish / Cancel buttons
    SampleTasks.jsx   Fetches sample tasks from the API (loading, error, data)
  pages/
    Landing.jsx       /              How it works + Start
    Register.jsx      /register      Validated sign-up form
    Login.jsx         /login         Simulated log in
    Dashboard.jsx     /app           Hero, timer, next quests
    Tasks.jsx         /app/tasks     Add, edit, complete tasks
    Upgrades.jsx      /app/upgrades  Buy gear with confirmation
    History.jsx       /app/history   Finished sessions
    Settings.jsx      /app/settings  Focus goal + rules
    NotFound.jsx      *              Any unknown address
```

Every file starts with a comment saying what it does and which lecture its pattern comes from.

## What I would build next

Saving progress between visits, scheduled breaks inside a session, a calendar, and bosses to
fight with your gear. Later: a community page and a store.

## AI use

- **Tool:** _fill in (for example: Claude for the build plan and starter code; Copilot)_
- **How I used it:** _fill in_
- **What I changed:** _fill in_
- **Not from course modules:** `setInterval`, `clearInterval`, `Date.now`, `Math`,
  `padStart`, `slice`, `some`, `trim`, `split`, `Number.isInteger`, the `<progress>` element,
  and CSS `transition`, `@keyframes` and `prefers-reduced-motion`.
