import { BookOpen, Award, Target, Clock } from "lucide-react";
import { DashboardCard } from "../components/DashboardCard";

const Dashboard = () => {
  return (
    <div className="p-10 pl-80 pr-10 max-w-[1800px] mx-auto animate-fade-in">
      <h1 className="text-4xl font-bold mb-10">Welcome back, Alex!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        <DashboardCard
          title="Active Courses"
          value={4}
          icon={<BookOpen size={24} />}
          trend={{ value: 12, isPositive: true }}
        />
        <DashboardCard
          title="Certifications"
          value={7}
          icon={<Award size={24} />}
          trend={{ value: 8, isPositive: true }}
        />
        <DashboardCard
          title="Skills Mastered"
          value={15}
          icon={<Target size={24} />}
          trend={{ value: 5, isPositive: true }}
        />
        <DashboardCard
          title="Learning Hours"
          value="32h"
          icon={<Clock size={24} />}
          trend={{ value: 3, isPositive: false }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-8 rounded-xl h-[500px]">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[
              "Completed Python Basics Course",
              "Earned AWS Cloud Practitioner Certificate",
              "Started Machine Learning Course",
              "Updated skill assessment",
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <p className="text-base">{activity}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-8 rounded-xl h-[500px]">
          <h2 className="text-2xl font-bold mb-6">Upcoming Deadlines</h2>
          <div className="space-y-4">
            {[
              "React Advanced - Project Due",
              "Data Structures Quiz",
              "UI/UX Workshop",
              "JavaScript Assessment",
            ].map((deadline, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-primary" />
                  <p className="text-base">{deadline}</p>
                </div>
                <span className="text-sm text-gray-400">2 days left</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;