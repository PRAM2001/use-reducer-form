
import Form from "./features/form/Form";
import "./styles.css";

export default function App() {
  return (
    <div>
      <header style={{ background: "#222", color: "white", padding: 12 }}>
        <h1 style={{ margin: 0 }}>Assignment 2 — useReducer Form</h1>
      </header>

      <main>
        <Form />
      </main>
    </div>
  );
}
