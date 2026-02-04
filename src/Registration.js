import { useState } from "react";

function Registration() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const validatePassword = (password) => {
    const pattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return pattern.test(password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validatePassword(form.password)) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
      );
      return;
    }

    console.log("Registration Data:", form);
    alert("Registration successful!");
  };

  return (
    <div>
      <h3>Registration</h3>

      <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
      />
      <br />

      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />
      <br />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />
      <br />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleSubmit}>Register</button>
    </div>
  );
}

export default Registration;
