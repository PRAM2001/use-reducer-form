
import React, { useReducer, useMemo } from "react";
import { formReducer, initialFormState} from "./reducer";
import type { FormState } from "./reducer";
import { TypedInput } from "./TypedInput";

function validate(state: FormState) {
  return {
    name: state.name.trim().length >= 3,
    email: /^\S+@\S+\.\S+$/.test(state.email),
  };
}

export default function Form() {
  const [state, dispatch] = useReducer(formReducer, initialFormState);

  const validation = useMemo(() => validate(state), [state]);

  const canSubmit = validation.name && validation.email;

  function onSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!canSubmit) {
      alert("Please fix validation errors before submitting.");
      return;
    }
    
    alert(`Submitted:\nName: ${state.name}\nEmail: ${state.email}`);
    dispatch({ type: "reset" });
  }

  return (
    <div style={{ maxWidth: 480, margin: "24px auto", padding: 16 }}>
      <h2>useReducer + TypeScript Form</h2>

      <form onSubmit={onSubmit}>
        <TypedInput
          id="name"
          label="Name"
          value={state.name}
          placeholder="Enter name (min 3 chars)"
          onChange={(val) => dispatch({ type: "update_name", payload: String(val) })}
        />

        {!validation.name && (
          <div style={{ color: "crimson", marginTop: -8, marginBottom: 8 }}>
            Name must be at least 3 characters.
          </div>
        )}

        <TypedInput
          id="email"
          label="Email"
          type="email"
          value={state.email}
          placeholder="you@example.com"
          onChange={(val) => dispatch({ type: "update_email", payload: String(val) })}
        />

        {!validation.email && (
          <div style={{ color: "crimson", marginTop: -8, marginBottom: 8 }}>
            Please enter a valid email.
          </div>
        )}

        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button type="submit" disabled={!canSubmit}>
            Submit
          </button>
          <button
            type="button"
            onClick={() => dispatch({ type: "reset" })}
            style={{ background: "#eee" }}
          >
            Reset
          </button>
        </div>
      </form>

      <section style={{ marginTop: 20 }}>
        <h3>Live preview</h3>
        <div style={{ padding: 12, border: "1px solid #ddd", borderRadius: 8 }}>
          <p>
            <strong>Name:</strong> {state.name || <em>(empty)</em>}
          </p>
          <p>
            <strong>Email:</strong> {state.email || <em>(empty)</em>}
          </p>
        </div>
      </section>
    </div>
  );
}
