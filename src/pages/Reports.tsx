import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const learningProgress = [
  { month: "Jan", courses: 2, hours: 15 },
  { month: "Feb", courses: 3, hours: 22 },
  { month: "Mar", courses: 4, hours: 30 },
  { month: "Apr", courses: 3, hours: 25 },
  { month: "May", courses: 5, hours: 35 },
  { month: "Jun", courses: 4, hours: 28 }
];

const skillDistribution = [
  { name: "Web Development", value: 35 },
  { name: "Data Science", value: 25 },
  { name: "UI/UX Design", value: 20 },
  { name: "Cloud Computing", value: 20 }
];

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7300"];

const Reports = () => {
  return (
    <div className="p-10 pl-80 pr-10 max-w-[1800px] mx-auto animate-fade-in">
      <h1 className="text-4xl font-bold mb-10">Reports & Analysis</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-[600px]">
          <CardHeader className="pb-2">
            <CardTitle className="text-2xl">Learning Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={learningProgress}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 14 }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 14 }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 14 }} />
                  <Tooltip />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="courses"
                    stroke="#8884d8"
                    name="Courses Completed"
                    strokeWidth={2}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="hours"
                    stroke="#82ca9d"
                    name="Learning Hours"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="h-[600px]">
          <CardHeader className="pb-2">
            <CardTitle className="text-2xl">Skill Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[500px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={skillDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={200}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {skillDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;