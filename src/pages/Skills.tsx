import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const skillCategories = [
  {
    category: "Technical Skills",
    skills: [
      { name: "JavaScript", level: 85 },
      { name: "Python", level: 75 },
      { name: "React", level: 80 },
      { name: "Node.js", level: 70 }
    ]
  },
  {
    category: "Soft Skills",
    skills: [
      { name: "Communication", level: 90 },
      { name: "Leadership", level: 85 },
      { name: "Problem Solving", level: 88 },
      { name: "Teamwork", level: 92 }
    ]
  }
];

const skillGrowthData = [
  { month: "Jan", growth: 65 },
  { month: "Feb", growth: 70 },
  { month: "Mar", growth: 75 },
  { month: "Apr", growth: 78 },
  { month: "May", growth: 82 },
  { month: "Jun", growth: 85 }
];

const Skills = () => {
  return (
    <div className="p-8 ml-64 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">Skills Overview</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {skillCategories.map((category) => (
          <Card key={category.category}>
            <CardHeader>
              <CardTitle>{category.category}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {category.skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="w-full">
        <CardHeader>
          <CardTitle>Skills Growth Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="growth" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Skills;