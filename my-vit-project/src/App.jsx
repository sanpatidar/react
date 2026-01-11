import { useReducer, useState } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { title: action.title, completed: false }];
    case "TOGGLE":
      return state.map((t, i) =>
        i === action.index ? { ...t, completed: !t.completed } : t
      );
    case "DELETE":
      return state.filter((_, i) => i !== action.index);
    default:
      return state;
  }
}

export default function App() {
  const [tasks, dispatch] = useReducer(reducer, []);
  const [text, setText] = useState("");

  return (
    <>
      <input onChange={e => setText(e.target.value)} />
      <button onClick={() => dispatch({ type: "ADD", title: text })}>
        Add
      </button>

      {tasks.map((t, i) => (
        <div key={i}>
          <span
            onClick={() => dispatch({ type: "TOGGLE", index: i })}
            style={{
              textDecoration: t.completed ? "line-through" : "none"
            }}
          >
            {t.title}
          </span>
          <button onClick={() => dispatch({ type: "DELETE", index: i })}>
            X
          </button>
        </div>
      ))}
    </>
  );
}
