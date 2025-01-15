import { Home, BookOpen, Award, Users, LineChart, User, FileText, BarChart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { icon: Home, label: "Dashboard", path: "/" },
  { icon: BookOpen, label: "Courses", path: "/courses" },
  { icon: Award, label: "Certifications", path: "/certifications" },
  { icon: Users, label: "Workshops", path: "/workshops" },
  { icon: LineChart, label: "Skills", path: "/skills" },
  { icon: BarChart, label: "Reports & Analysis", path: "/reports" },
  { icon: User, label: "Profile", path: "/profile" },
  { icon: FileText, label: "Progress Report", path: "/progress" },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="w-72 h-screen bg-secondary fixed left-0 top-0 p-6 flex flex-col gap-6 border-r border-white/10">
      <div className="flex items-center gap-3 px-2">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
          <span className="text-white font-bold text-lg">ST</span>
        </div>
        <h1 className="text-2xl font-bold">SkillTracker</h1>
      </div>
      
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "hover:bg-white/5 text-gray-300"
              }`}
            >
              <item.icon size={22} />
              <span className="text-base">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};