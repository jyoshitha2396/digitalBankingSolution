import React from "react";
import Dashboard from "./pages/Dashboard";

function App() {
  // Dummy user data — replace this later with real backend response
  const dummyUser = {
    name: "Jyoshitha",
    email: "jyoshitha@example.com",
    phone: "+91 9876543210",
    address: "Hyderabad, India",
    balance: 5000,
  };

  return (
    <div style={{ background: "#f0f2f5", minHeight: "100vh", padding: "20px" }}>
      <Dashboard user={dummyUser} />
    </div>
  );
}

export default App;
