import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("student");
  const [exam, setExam] = useState("Jee");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = { name, email, password, role };

    if (role === "student") {
      formData.exam = exam;
    }

    try {
      await register(formData);

      const message =
        role === "mentor"
          ? "Registration successful. Your mentor account needs admin approval before you can log in."
          : "Registration successful. Please log in.";

      navigate("/login", { replace: true, state: { message } });
    } catch (error) {
      setError(
        error.response?.data?.message || "Sorry, unable to register."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main>
      <h1>Sign up</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            minLength="2"
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label>
          Role:
          <select
            value={role}
            onChange={(event) => setRole(event.target.value)}
          >
            <option value="student">Student</option>
            <option value="mentor">Mentor</option>
          </select>
        </label>

        {role === "student" && (
          <label>
            Exam:
            <select
              value={exam}
              onChange={(event) => setExam(event.target.value)}
            >
              <option value="Jee">IIT JEE</option>
              <option value="Ioe">IOE</option>
              <option value="Cee">CEE</option>
              <option value="Neet">NEET</option>
              <option value="Compex">Compex</option>
              <option value="All">All</option>
              <option value="None">None</option>
            </select>
          </label>
        )}

        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength="8"
            required
          />
        </label>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing up..." : "Sign up"}
        </button>
      </form>

      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </main>
  );
}

export default RegisterPage;