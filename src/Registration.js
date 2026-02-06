import { useState } from "react";

function Registration() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setStatus("Registering...");

    try {
      // check existing email
      const checkRes = await fetch(
        `http://localhost:3001/users?email=${encodeURIComponent(form.email)}`
      );
      const existing = await checkRes.json();

      if (existing.length > 0) {
        setStatus("❌ Email already exists");
        return;
      }

      // create user
      await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      setStatus("✅ Registration successful");
      setForm({ name: "", email: "", password: "" });
    } catch (error) {
      setStatus("❌ Server error");
    }
  };

  return (
    <div>
      <h3>Registration</h3>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <br />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <br />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />
      <br />

      <button onClick={handleRegister}>Register</button>

      {status && <p>{status}</p>}
    </div>
  );
}

export default Registration;
