import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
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

const Progress = () => {
  return (
    <div className="p-8 ml-64 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">Progress Report</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Overall Learning Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="progress"
                    stroke="#8884d8"
                    fill="#8884d8"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Learning Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {learningGoals.map((goal, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{goal.title}</span>
                    <span className="text-sm text-muted-foreground">
                      Deadline: {goal.deadline}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={goal.progress} className="h-2" />
                    <span className="text-sm font-medium w-12">{goal.progress}%</span>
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

export default Progress;