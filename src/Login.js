import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setStatus("Checking credentials...");

    try {
      const res = await fetch(
        `http://localhost:3001/users?email=${encodeURIComponent(
          email
        )}&password=${encodeURIComponent(password)}`
      );

      const data = await res.json();

      if (data.length > 0) {
        setStatus("✅ Login successful");
      } else {
        setStatus("❌ Invalid email or password");
      }
    } catch (error) {
      setStatus("❌ Server error");
    }
  };

  return (
    <div>
      <h3>Login</h3>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <button onClick={handleLogin}>Login</button>

      {status && <p>{status}</p>}
    </div>
  );
}

export default Login;
