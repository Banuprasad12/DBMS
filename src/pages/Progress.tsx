import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress as ProgressBar } from "@/components/ui/progress";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const progressData = [
  { month: "Jan", progress: 30 },
  { month: "Feb", progress: 45 },
  { month: "Mar", progress: 55 },
  { month: "Apr", progress: 65 },
  { month: "May", progress: 75 },
  { month: "Jun", progress: 85 }
];

const learningGoals = [
  {
    title: "Complete Advanced React Course",
    progress: 75,
    deadline: "March 30, 2024"
  },
  {
    title: "Earn AWS Certification",
    progress: 45,
    deadline: "April 15, 2024"
  },
  {
    title: "Master TypeScript",
    progress: 60,
    deadline: "May 1, 2024"
  },
  {
    title: "Build Portfolio Projects",
    progress: 30,
    deadline: "June 30, 2024"
  }
];

const ProgressPage = () => {
  return (
    <div className="p-10 pl-80 pr-10 max-w-[1800px] mx-auto animate-fade-in">
      <h1 className="text-4xl font-bold mb-10">Progress Report</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-[600px]">
          <CardHeader className="pb-2">
            <CardTitle className="text-2xl">Overall Learning Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 14 }} />
                  <YAxis tick={{ fontSize: 14 }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="progress"
                    stroke="#8884d8"
                    fill="#8884d8"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="h-[600px]">
          <CardHeader className="pb-2">
            <CardTitle className="text-2xl">Learning Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8 mt-4">
              {learningGoals.map((goal, index) => (
                <div key={index} className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-lg font-medium">{goal.title}</span>
                    <span className="text-lg text-muted-foreground">
                      Deadline: {goal.deadline}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <ProgressBar value={goal.progress} className="h-3" />
                    <span className="text-lg font-medium w-16">{goal.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProgressPage;