# Time Dungeon

**Live site:** (https://milestone-sigma-flame.vercel.app/)

Time Dungeon is a study app that turns focus time and finished tasks into points you spend
on gear for your character. It is for college students and professionals who do a lot of
sit-down work and want a little game to keep them going.

<img width="1262" height="634" alt="Screenshot 2026-12-03 142946" src="https://github.com/user-attachments/assets/fdf6abb4-3656-477b-87f2-026fd51eda57" />
<img width="1269" height="620" alt="Screenshot 2026-12-03 143001" src="https://github.com/user-attachments/assets/9acaf3d5-10ab-45a3-ad07-0fd51569af85" />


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
| How are points earned? | 1 point per full minute of focus to start, plus 1 for each piece of gear you own, paid when you press **Finish**. A task pays 10 points when completed. |
| Pause, cancel, reload? | Pause stops the clock and Resume continues. Cancel pays nothing. Progress is saved in this browser (localStorage). A reload resets an unfinished timer. |
| No repeat points? | Each task has a `rewarded` flag. Once it is true, the task never pays again. |
| Upgrades? | Iron Sword (20), Oak Shield (40), Hero's Cape (60). Each can be bought once, shows on the hero and adds 1 point per minute. |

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


## What I would build next

Syncing progress across devices, scheduled breaks inside a session, a calendar, and bosses to
fight with your gear. Later: a community page and a store.

## AI use

- Tool: I used claude code throughout the build process
- How I used it: I used it for quick prototyping and expansion with sample code. 
- What I changed: The entire project was an iterative process. I would generate code based on my own previous code and prompting with context. Checks and alterations followed
