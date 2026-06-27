import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { useAuth } from "../context/authContext";
import { showError, showSuccess,showConfirm } from "../utils/alerts";

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    showConfirm("Are you sure you want to logout?").then((result) => {
      if (result) {
        logoutUser();
        navigate("/login");
      }
    });
  }

  if (!user) return null;

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-lg font-bold text-white shadow-lg">
            T
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900">TaskFlow</h1>
            <p className="text-xs text-slate-500">Team Workflow App</p>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link className="text-sm font-medium text-slate-600 hover:text-slate-950" to="/">
            Dashboard
          </Link>

          <Link
            className="text-sm font-medium text-slate-600 hover:text-slate-950"
            to="/create-task"
          >
            Create Task
          </Link>

          <div className="hidden items-center gap-2 rounded-full border bg-slate-50 px-3 py-1.5 md:flex">
            <span className="text-sm text-slate-700">
              {user.username || user.name || user.email}
            </span>
            <Badge variant="secondary">{user.role}</Badge>
          </div>

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;