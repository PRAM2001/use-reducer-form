
export interface FormState {
  name: string;
  email: string;
}

export type Action =
  | { type: "update_name"; payload: string }
  | { type: "update_email"; payload: string }
  | { type: "reset" };

export const initialFormState: FormState = { name: "", email: "" };

export function formReducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "update_name":
      return { ...state, name: action.payload };
    case "update_email":
      return { ...state, email: action.payload };
    case "reset":
      return { name: "", email: "" };
    default:
      
      return state;
  }
}
