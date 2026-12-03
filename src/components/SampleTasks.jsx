// SampleTasks.jsx: real data from an API. Shows loading, error, or the data.
// Pattern from: Lecture 17 (fetch in useEffect, response.ok, ignore flag, three states)
// The API is JSONPlaceholder, a free practice API with no key. Its text is placeholder Latin.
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
    return () => {
      ignore = true;
    };
  }, []);

  function add(item) {
    setTasks([...tasks, { id: "api-" + item.id, title: item.title, rewarded: false }]);
  }

  return (
    <section className="card" aria-labelledby="sample-title">
      <h2 id="sample-title">Quest board</h2>
      <p className="muted">Sample tasks loaded from an online API. Add any to your list.</p>

      {loading && <p role="status" className="loading">Summoning quests…</p>}
      {error && <p role="alert" className="error">Could not load sample tasks. {error}</p>}

      {data && (
        <ul className="list">
          {data.slice(0, 5).map((item) => {
            const added = tasks.some((t) => t.id === "api-" + item.id);
            return (
              <li key={item.id} className="list-row">
                <span>{item.title}</span>
                <button type="button" className="btn" onClick={() => add(item)} disabled={added}>
                  {added ? "Added" : "Add"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
