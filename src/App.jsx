// App.jsx
import React from "react";
import "./app.css";

/**
 * useForm - a simple reusable hook to manage form state and submission
 * @param {Object} initialValues - initial field values
 * @param {Function} onSubmit - callback receiving (values) when form submitted
 */
function useForm(initialValues = {}, onSubmit = (v) => {}) {
  const [values, setValues] = React.useState(initialValues);

  // log initial state once (optional)
  React.useEffect(() => {
    console.log("useForm initialized with:", initialValues);
  }, []); // eslint-disable-line

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;
    setValues((prev) => {
      const next = { ...prev, [name]: nextValue };
      console.log("Input change:", { name, value: nextValue, next });
      return next;
    });
  };

  const handleSubmit = (e) => {
    e && e.preventDefault();
    console.log("Form submit:", values);
    onSubmit(values);
  };

  const reset = (newValues = initialValues) => {
    setValues(newValues);
  };

  return { values, handleChange, handleSubmit, reset, setValues };
}

/* LoginForm - demonstrates reusing useForm for a simple login */
function LoginForm() {
  const onLogin = (vals) => {
    // Example: call an API or process login values
    console.log("Login handler received:", vals);
    // for demo, reset password only
    // reset(); // optional
  };

  const { values, handleChange, handleSubmit, reset } = useForm(
    { email: "", password: "", remember: false },
    onLogin
  );

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Student Login</h2>
      <label>
        Email
        <input
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          placeholder="student@school.edu"
          required
        />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          placeholder="password"
          required
        />
      </label>

      <label className="row">
        <input
          name="remember"
          type="checkbox"
          checked={values.remember}
          onChange={handleChange}
        />
        <span>Remember me</span>
      </label>

      <div className="actions">
        <button type="submit">Log in</button>
        <button
          type="button"
          className="muted"
          onClick={() => reset({ email: "", password: "", remember: false })}
        >
          Reset
        </button>
      </div>
    </form>
  );
}

/* RegisterForm - another form that uses the same hook to demonstrate reusability */
function RegisterForm() {
  const onRegister = (vals) => {
    // Example: perform registration
    console.log("Register handler received:", vals);
    alert("Registration submitted — check console for details.");
  };

  const { values, handleChange, handleSubmit } = useForm(
    {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    onRegister
  );

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Student Registration</h2>
      <label>
        First name
        <input
          name="firstName"
          value={values.firstName}
          onChange={handleChange}
          placeholder="First"
          required
        />
      </label>

      <label>
        Last name
        <input
          name="lastName"
          value={values.lastName}
          onChange={handleChange}
          placeholder="Last"
          required
        />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          placeholder="student@school.edu"
          required
        />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          placeholder="at least 6 chars"
          required
        />
      </label>

      <label>
        Confirm password
        <input
          name="confirmPassword"
          type="password"
          value={values.confirmPassword}
          onChange={handleChange}
          placeholder="repeat password"
          required
        />
      </label>

      <div className="actions">
        <button type="submit">Register</button>
      </div>
    </form>
  );
}

/* App - main page showing both forms side-by-side */
export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Reusable Form Handling Hook — Demo</h1>
        <p className="subtitle">
          Both forms use the same <code>useForm</code> hook. Open the console to
          see logs on input changes and submission.
        </p>
      </header>

      <main className="forms">
        <LoginForm />
        <RegisterForm />
      </main>

      <footer className="footer">
        <small>Tip: open browser console to see the input & submit logs.</small>
      </footer>
    </div>
  );
}