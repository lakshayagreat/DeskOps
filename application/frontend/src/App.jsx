import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import CreateTicket from "./pages/CreateTicket";
import TicketDetails from "./pages/TicketDetails";
import Users from "./pages/Users";
import Deployments from "./pages/Deployments";
import Environments from "./pages/Environments";
import { useAuth } from "./context/AuthContext";

function Protected({ children }) {
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  if (!user) return <Navigate to="/login" replace />;
  
  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-950">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
      <div className="flex flex-1 flex-col min-w-0">
        <Topbar />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Protected><Dashboard /></Protected>} />
        <Route path="/tickets" element={<Protected><Tickets /></Protected>} />
        <Route path="/tickets/new" element={<Protected><CreateTicket /></Protected>} />
        <Route path="/tickets/:id" element={<Protected><TicketDetails /></Protected>} />
        <Route path="/users" element={<Protected><Users /></Protected>} />
        <Route path="/deployments" element={<Protected><Deployments /></Protected>} />
        <Route path="/environments" element={<Protected><Environments /></Protected>} />
      </Routes>
    </BrowserRouter>
  );
}
// 1796713133
