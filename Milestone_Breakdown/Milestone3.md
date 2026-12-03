# Time Dungeon: Build Plan (Milestone 3)

**Due: Thursday, Dec 3, by the start of class.** Submit the GitHub link and the live Vercel link on Blackboard. 10-minute demo. No late work. Final code review: Friday, Dec 11.

Tags like **[L18]** name the course material each step comes from. **[R]** = Lecture 18 Routing, **[F]** = Forms and Validation, **[S]** = Sharing State, **[D]** = Deploying, **[AI]** = the AI lectures.
The code below is adapted from those patterns and **has not been run**. Test each step.

## Read first: gaps in the modules

"Only module code" cannot cover everything. These are NOT in the course files in this Project:

| Needed | Why | Choice |
| --- | --- | --- |
| `setInterval`, `clearInterval`, `Date.now`, `Math` functions | A focus timer cannot tick or measure time without them | Use, disclose in README, ask instructor |
| CSS `transition`, `@keyframes`, reduced motion | M3 requires motion. No motion lecture is in the files | Check Blackboard. `styles.css` already uses all three |
| `localStorage` | Saving data across reloads | **Left out.** A reload resets progress |
| `vercel.json` rewrite | Makes typed URLs work | Already in your repo |

Your repo also has `useRef` and inline SVG, which I did not find in the modules. Step 2 removes both.

**Scope:** Milestone 1 proposed calendar, breaks and bosses. This plan leaves them for later. The M3 handout says to **talk to your instructor before dropping a feature**. I also don't have your Milestone 2 document: everything that worked there must still work, so compare it with this plan.

## Game rules (proposed answers to your four questions)

Change any you disagree with before coding.

1. **Earning points:** 1 point per full minute of focus, awarded when you press Finish. A task gives 10 points when first completed.
2. **Pause / cancel / reload:** Pause stops counting and Resume continues. Cancel awards nothing. A reload loses the session and all progress (say so on screen).
3. **No repeat awards:** each task has a `rewarded` flag. Once true, it never pays again.
4. **Upgrades:** Sword (20), Shield (40), Cape (60). Each can be bought once.

## Screens and routes [R] [L15]

| URL | Screen | Contents |
| --- | --- | --- |
| `/` | Landing | How it works, links to register, login, app |
| `/register` | Register | Validated form |
| `/login` | Login | Validated form (simulated) |
| `/app` | Dashboard | Character, points, timer |
| `/app/tasks` | Tasks | Add, edit, complete, load sample tasks |
| `/app/upgrades` | Upgrades | Buy, with confirmation |
| `/app/history` | History | Finished sessions |
| `/app/settings` | Settings | Session goal in minutes |
| `*` | Not found | Link home |

Do not block `/app` behind login. M3 says the site opens without signing in and every typed URL must work. Show "Guest" when logged out.

Later: community, store, courses, calendar, breaks, bosses.

## File layout [L7] [L8]

```
src/
  main.jsx
  App.jsx
  index.css            (your styles.css, moved)
  GameContext.jsx
  data/upgrades.js
  components/  AppLayout.jsx  FocusTimer.jsx  Character.jsx  SampleTasks.jsx
  pages/       Landing  Register  Login  Dashboard  Tasks  Upgrades  History  Settings  NotFound  (.jsx)
```

---

## Step 1: Clean up and install [L7] [R] [L12]

```
npm install
npm i react-router
```

Add `vite.config.js` in the project root (from [L12], without Tailwind):

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
```

- Delete `script.js` (the old non-React version; nothing loads it).
- Move `styles.css` to `src/index.css` and update the import in `main.jsx`.
- Run `npm run dev`.

**Done when:** the current start screen loads with no console errors. Commit.

## Step 2: Routes and layout, then deploy right away [R] [D]

- Wrap `<App />` in `<BrowserRouter>` in `main.jsx` [R step 2].
- Move the start screen into `pages/Landing.jsx`. Replace the Start button with `<Link to="/app">`. Remove `useRef` and the SVG.
- Make every other page as a heading only.
- `App.jsx`:

```jsx
<Routes>
  <Route path="/" element={<Landing />} />
  <Route path="/register" element={<Register />} />
  <Route path="/login" element={<Login />} />
  <Route path="/app" element={<AppLayout />}>
    <Route index element={<Dashboard />} />
    <Route path="tasks" element={<Tasks />} />
    <Route path="upgrades" element={<Upgrades />} />
    <Route path="history" element={<History />} />
    <Route path="settings" element={<Settings />} />
  </Route>
  <Route path="*" element={<NotFound />} />
</Routes>
```

- `AppLayout.jsx`: `<header><nav>` with `NavLink`s (use `end` on the `/app` link), then `<main><Outlet /></main>`.
- Commit, push to `main`, import the repo in Vercel.

**Done when:** typing `/app/tasks` into the live address bar works. Do this before adding features.

## Step 3: Shared state [S] [L9] [L10]

The timer lives here too, so it keeps running when you change pages.

`src/GameContext.jsx`:

```jsx
import { createContext, useEffect, useState } from "react";

export const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [user, setUser] = useState("");
  const [points, setPoints] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [owned, setOwned] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [goal, setGoal] = useState(25);

  // timer
  const [startedAt, setStartedAt] = useState(null);
  const [banked, setBanked] = useState(0);
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (startedAt === null) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [startedAt]);

  const running = startedAt !== null;
  const elapsed = banked + (running ? Math.max(0, now - startedAt) : 0);
  const seconds = Math.floor(elapsed / 1000);

  function start() {
    const time = Date.now();
    setStartedAt(time);
    setNow(time);
  }

  function pause() {
    if (!running) return;
    setBanked(banked + Date.now() - startedAt);
    setStartedAt(null);
  }

  function cancel() {
    setStartedAt(null);
    setBanked(0);
  }

  function finish() {
    const total = banked + (running ? Date.now() - startedAt : 0);
    if (total === 0) return;
    const minutes = Math.floor(total / 60000);
    setPoints(points + minutes);
    setSessions([...sessions, { id: Date.now(), minutes }]);
    cancel();
  }

  function completeTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task || task.rewarded) return;
    setPoints(points + 10);
    setTasks(tasks.map((t) => (t.id === id ? { ...t, rewarded: true } : t)));
  }

  function buy(item) {
    if (owned.includes(item.id) || points < item.cost) return;
    setPoints(points - item.cost);
    setOwned([...owned, item.id]);
  }

  return (
    <GameContext value={{
      user, setUser, points, tasks, setTasks, owned, sessions, goal, setGoal,
      running, seconds, start, pause, cancel, finish, completeTask, buy,
    }}>
      {children}
    </GameContext>
  );
}
```

Why `Date.now()` instead of adding 1 each tick: browsers can slow timers in background tabs, and this app is meant to sit in one.

Wrap in `main.jsx`: `<BrowserRouter><GameProvider><App /></GameProvider></BrowserRouter>`.

**Done when:** a component can read `points` with `useContext(GameContext)`.

## Step 4: Dashboard and timer [L9] [S]

`FocusTimer.jsx`:

```jsx
import { useContext } from "react";
import { GameContext } from "../GameContext.jsx";

export default function FocusTimer() {
  const { running, seconds, goal, start, pause, cancel, finish } = useContext(GameContext);
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <section>
      <h2>Focus timer</h2>
      <p>{mins}:{secs} of {goal}:00</p>
      <button type="button" onClick={running ? pause : start}>
        {running ? "Pause" : seconds > 0 ? "Resume" : "Start"}
      </button>
      <button type="button" onClick={finish}>Finish</button>
      <button type="button" onClick={cancel}>Cancel</button>
    </section>
  );
}
```

- `Character.jsx`: a name, plus a list or image for each owned upgrade (images need `alt` text [L14]).
- Dashboard: user name or "Guest", points, `<Character />`, `<FocusTimer />`.

**Done when:** over 1 minute + Finish adds 1 point; Cancel adds none; changing pages keeps the timer.

## Step 5: Forms [F]

- `Register.jsx`: copy the lecture's `SignUpForm` structure: `validateEmail`, `validatePassword`, check on blur and on submit, `noValidate`, `aria-invalid`, `aria-describedby`.
- On success: `setUser(email)` and `navigate("/app")` with `useNavigate` [L15].
- `Login.jsx`: only check both fields are filled.
- Never store the password. Label the screens as a demo login.

**Done when:** empty email, `sam.example.com`, and `abc` each show their own message.

## Step 6: Tasks [L9] [L8]

State in the page: `title`, `editingId`, `error`.

- **Add** (form with `preventDefault`; reject an empty title with a message):
  `setTasks([...tasks, { id: Date.now(), title, rewarded: false }]);`
- **Edit:** put the title back in the input, then on save:
  `setTasks(tasks.map((t) => (t.id === editingId ? { ...t, title } : t)));`
- **Complete:** `<button disabled={task.rewarded} onClick={() => completeTask(task.id)}>`
- Empty state: "No tasks yet." [L16]
- Use `key={task.id}`.

**Done when:** completing a task adds 10 points once and cannot be repeated.

## Step 7: Real data from an API [L17]

`SampleTasks.jsx`, shown on the Tasks page. This is the lecture's JSONPlaceholder pattern. Its text is placeholder Latin, so label it "sample tasks".

```jsx
import { useContext, useEffect, useState } from "react";
import { GameContext } from "../GameContext.jsx";

const url = "https://jsonplaceholder.typicode.com/todos?userId=1";

export default function SampleTasks() {
  const { tasks, setTasks } = useContext(GameContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Status " + response.status);
        const json = await response.json();
        if (!ignore) setData(json);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  if (loading) return <p role="status">Loading sample tasks…</p>;
  if (error) return <p role="alert">Could not load sample tasks. {error}</p>;

  function add(item) {
    setTasks([...tasks, { id: "api-" + item.id, title: item.title, rewarded: false }]);
  }

  return (
    <ul>
      {data.slice(0, 3).map((item) => (
        <li key={item.id}>
          {item.title}
          <button type="button" onClick={() => add(item)}
            disabled={tasks.some((t) => t.id === "api-" + item.id)}>
            Add
          </button>
        </li>
      ))}
    </ul>
  );
}
```

(`slice`, `some` and `padStart` are standard JavaScript I did not find in the lectures.)

**Done when:** you see Loading, then three tasks. To see loading in the demo, use DevTools > Network > slow throttling.

## Step 8: Upgrades, history, settings [L8] [L9]

`data/upgrades.js`:

```js
export const upgrades = [
  { id: "sword", name: "Iron Sword", cost: 20 },
  { id: "shield", name: "Shield", cost: 40 },
  { id: "cape", name: "Cape", cost: 60 },
];
```

- **Upgrades:** `map` to cards. State `pending` holds the item clicked; show "Buy X for N points?" with Confirm and Cancel. Disable if owned or too expensive, and say why in text.
- **History:** `map` over `sessions`; empty state "No sessions yet."
- **Settings:** labeled number input for `goal`. `onChange={(e) => setGoal(Number(e.target.value))}`.

**Done when:** buying subtracts points and the item appears on the character.

## Step 9: Style, responsive, motion [L3] [L13] [L14]

- Plain CSS. Phone layout first, then `@media (min-width: 700px)`.
- Your current `h1` is very large (landing-page size). Limit that rule to `.start-screen h1`.
- `box-sizing: border-box`, spacing scale, `nav a.active { font-weight: bold; }`.
- Motion with a purpose (not from the modules, see top): a short animation on the success message after buying an upgrade. Keep the `prefers-reduced-motion` block.

**Done when:** no sideways scroll at 360px wide.

## Step 10: Accessibility pass [L2] [L14] [F]

- [ ] Tab reaches every link, field and button; focus is visible
- [ ] Every input has a label (clicking it focuses the field)
- [ ] One `h1` per page, one `main`
- [ ] Contrast 4.5:1 for text, 3:1 for large text and controls
- [ ] Errors are text, not color only
- [ ] Targets at least 24x24px

## Step 11: README, final deploy, submit [D] [AI]

```
# Time Dungeon
Live: <your Vercel link>

A study app that turns focus time and finished tasks into points for
upgrading a character. For students and people who work at a desk.

![Screenshot](screenshot.png)

## Run locally
git clone <repo link>
cd Milestone
npm install
npm run dev

## API
JSONPlaceholder (/todos). No key needed.

## Next
Saved progress, breaks, calendar, bosses, community.

## AI use
- Tool:
- How I used it:
- What I changed:
- Not from course modules:
```

Fill in AI use honestly, including that Claude wrote this plan and its code samples.

- [ ] `npm run build` succeeds
- [ ] Pushed to `main`; Vercel shows the latest commit
- [ ] Every URL opens when typed, on a phone too
- [ ] Opened on a device you did not develop on
- [ ] Both links submitted on Blackboard

## Demo script (10 minutes with questions)

Navigate by clicking: typing a URL or reloading resets your progress.

1. What it is for (1 min)
2. Register wrongly, show errors, then correctly
3. Open Tasks, show loading, then data
4. Complete two tasks (20 points), buy the Sword
5. Start, pause and finish a timer
6. One thing you are pleased with, one thing that was harder than expected

## If time runs short

Order: Steps 1-2 (deployed) > 7 (data) > 5 (form) > 4 and 6 (main flow) > README > 10 > 9 > 8. Commit and push after every step. Skip task editing, Settings and History first, and tell your instructor.

## Practice for the Dec 11 code review

For Complete task, be able to say: where the click starts (`Tasks.jsx` button), what runs (`completeTask`), what changes (`points`, `rewarded`), what the user sees, and one change you could make (pay 15 instead of 10, then check the total).
