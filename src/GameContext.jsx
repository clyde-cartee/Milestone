// GameContext.jsx: the game's shared memory. Points, tasks, gear, sessions and the timer live here,
// so every page can read them and the timer keeps running when you change pages.

import { createContext, useEffect, useState } from "react";
import { POINTS_PER_MINUTE, TASK_REWARD, DEFAULT_GOAL } from "./data/rules.js";
import { DEFAULT_COLORS } from "./data/colors.js";
import { upgrades } from "./data/upgrades.js";

export const GameContext = createContext(null);

// Read a saved value from the browser, or use the fallback if nothing is saved yet.

function load(key, fallback) {
  return JSON.parse(localStorage.getItem(key)) ?? fallback;
}

export function GameProvider({ children }) {
  // ----- Player -----
  const [user, setUser] = useState(() => load("user", "")); // "" means Guest (simulated login)
  const [points, setPoints] = useState(() => load("points", 0));

  // ----- Lists -----
  const [tasks, setTasks] = useState(() => load("tasks", [])); // { id, title, rewarded }
  const [owned, setOwned] = useState(() => load("owned", [])); // upgrade ids, like "sword"
  const [sessions, setSessions] = useState(() => load("sessions", [])); // { id, minutes, points }

  // ----- Settings -----
  const [goal, setGoal] = useState(() => load("goal", DEFAULT_GOAL)); // minutes
  const [colors, setColors] = useState(() => load("colors", DEFAULT_COLORS)); // { skin, shirt, sleeves, pants, cape }

  // Points per minute: the starting rate plus the bonus from each owned piece of gear
  const rate = upgrades
    .filter((item) => owned.includes(item.id))
    .reduce((sum, item) => sum + item.bonus, POINTS_PER_MINUTE);

  // ----- Saving -----
  // Runs after any of these change. The running timer is not saved.
  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("points", JSON.stringify(points));
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("owned", JSON.stringify(owned));
    localStorage.setItem("sessions", JSON.stringify(sessions));
    localStorage.setItem("goal", JSON.stringify(goal));
    localStorage.setItem("colors", JSON.stringify(colors));
  }, [user, points, tasks, owned, sessions, goal, colors]);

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
    const earned = minutes * rate;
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

  // Reset account: put everything back to its starting value. The save effect stores the result.
  function resetAll() {
    cancel(); // stops the timer
    setUser("");
    setPoints(0);
    setTasks([]);
    setOwned([]);
    setSessions([]);
    setGoal(DEFAULT_GOAL);
    setColors(DEFAULT_COLORS);
  }

  return (
    <GameContext
      value={{
        user, setUser, points, rate,
        tasks, setTasks, owned, sessions,
        goal, setGoal,
        colors, setColors,
        running, seconds, start, pause, cancel, finish,
        completeTask, buy, resetAll,
      }}
    >
      {children}
    </GameContext>
  );
}
