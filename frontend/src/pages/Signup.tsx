import { useContext, useState } from "react";
import API from "../api/client";
import { AuthContext } from "../state/AuthContext";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";

export default function Signup() {
  const { setUser } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const nav = useNavigate();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await API.post("/api/auth/signup", { email, password, name });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      nav("/");
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        alert(err?.response?.data?.message);
      } else {
        alert("Something went wrong");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Sign up</h1>
      <form
        onSubmit={submit}
        className="bg-white p-6 rounded shadow-sm space-y-4"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Full name"
        />
        <input
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Email"
        />
        <input
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          className="w-full p-2 border rounded"
          placeholder="Password"
        />
        <button className="btn w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Create account</button>
      </form>
    </div>
  );
}
