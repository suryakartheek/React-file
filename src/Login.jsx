import { useState } from "react";

const users = {
  "student@kalvium.com": { password: "123456", role: "student" },
  "teacher@kalvium.com": { password: "teacher123", role: "teacher" },
  "admin@kalvium.com": { password: "admin123", role: "admin" }
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userRole, setUserRole] = useState(null);

  const handleLogin = () => {
    if (users[email] && users[email].password === password) {
      setUserRole(users[email].role);
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div>
      {userRole ? (
        <Dashboard role={userRole} />
      ) : (
        <>
          <h2>Login to Kalvium</h2>
          <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          <button onClick={handleLogin}>Login</button>
        </>
      )}
    </div>
  );
};

const Dashboard = ({ role }) => {
  return (
    <div>
      <h2>Welcome, {role.toUpperCase()} 🎉</h2>
      {role === "student" && <p>You can access the Library 📚</p>}
      {role === "teacher" && <p>You can enter the Staff Room 🏫</p>}
      {role === "admin" && <p>You have access to everything 🛠️</p>}
    </div>
  );
};

export default Login;