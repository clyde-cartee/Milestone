// GameContext.jsx: the game's shared memory. Points, tasks, gear, sessions and the timer live here,
// so every page can read them and the timer keeps running when you change pages.
// Pattern from: Sharing State in React (createContext, Provider, useContext),
// Lecture 09 (useState, never mutate) and Lecture 17 (useEffect with cleanup).
// Not from the modules: setInterval, clearInterval, Date.now and Math. A timer needs them.
import { createContext, useEffect, useState } from "react";
import { POINTS_PER_MINUTE, TASK_REWARD, DEFAULT_GOAL } from "./data/rules.js";

export const GameContext = createContext(null);

export function GameProvider({ children }) {
  // ----- Player -----
  const [user, setUser] = useState(""); // "" means Guest (simulated login)
  const [points, setPoints] = useState(0);

  // ----- Lists -----
  const [tasks, setTasks] = useState([]); // { id, title, rewarded }
  const [owned, setOwned] = useState([]); // upgrade ids, like "sword"
  const [sessions, setSessions] = useState([]); // { id, minutes, points }

  // ----- Settings -----
  const [goal, setGoal] = useState(DEFAULT_GOAL); // minutes

  // ----- Timer -----
  // startedAt: when the current run began (null while stopped or paused)
  // banked: milliseconds saved from earlier runs before a pause
  // now: the latest clock reading, updated once a second so the screen redraws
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

  // Cancel: stop and award nothing
  function cancel() {
    setStartedAt(null);
    setBanked(0);
  }

  // Finish: pay for every full minute, save the session, reset the timer
  function finish() {
    const total = banked + (running ? Date.now() - startedAt : 0);
    if (total === 0) return;
    const minutes = Math.floor(total / 60000);
    const earned = minutes * POINTS_PER_MINUTE;
    setPoints(points + earned);
    setSessions([...sessions, { id: Date.now(), minutes, points: earned }]);
    cancel();
  }

  // Complete a task: pays once. The rewarded flag stops repeat payouts.
  function completeTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task || task.rewarded) return;
    setPoints(points + TASK_REWARD);
    setTasks(tasks.map((t) => (t.id === id ? { ...t, rewarded: true } : t)));
  }

  // Buy an upgrade: only if not owned and affordable
  function buy(item) {
    if (owned.includes(item.id) || points < item.cost) return;
    setPoints(points - item.cost);
    setOwned([...owned, item.id]);
  }

  return (
    <GameContext
      value={{
        user, setUser, points,
        tasks, setTasks, owned, sessions,
        goal, setGoal,
        running, seconds, start, pause, cancel, finish,
        completeTask, buy,
      }}
    >
      {children}
    </GameContext>
  );
}
