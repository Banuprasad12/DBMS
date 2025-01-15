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
    <div className="p-10 pl-80 pr-10 max-w-[1800px] mx-auto animate-fade-in">
      <h1 className="text-4xl font-bold mb-10">Skills Overview</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        {skillCategories.map((category) => (
          <Card key={category.category} className="h-[400px]">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl">{category.category}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {category.skills.map((skill) => (
                <div key={skill.name} className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-medium">{skill.name}</span>
                    <span className="text-lg text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-3" />
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="w-full h-[500px]">
        <CardHeader className="pb-2">
          <CardTitle className="text-2xl">Skills Growth Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 14 }} />
                <YAxis tick={{ fontSize: 14 }} />
                <Tooltip />
                <Bar dataKey="growth" fill="#8884d8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Skills;