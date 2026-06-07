import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email && password) {
      localStorage.setItem("auth", "true");
      navigate("/landing");
    } else {
      alert("Enter email and password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center text-white">
      <div className="bg-slate-900 p-8 rounded-xl w-96 border border-slate-800">

        <h1 className="text-2xl font-bold mb-6 text-center">
          QuantEdge Login
        </h1>

        <input
          className="w-full p-3 mb-4 bg-slate-800 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-3 mb-6 bg-slate-800 rounded"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-green-500 py-3 rounded font-semibold hover:bg-green-600"
        >
          Login
        </button>

        <p className="text-xs text-slate-400 mt-4 text-center">
          Demo login only (no real auth)
        </p>

      </div>
    </div>
  );
}

export default Login;