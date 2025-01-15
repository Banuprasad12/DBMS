import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, Users, Star } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Advanced Web Development",
    description: "Learn modern web development with React, Node.js, and TypeScript",
    progress: 75,
    duration: "12 weeks",
    enrolled: 1234,
    rating: 4.8,
    category: "Development"
  },
  {
    id: 2,
    title: "Data Science Fundamentals",
    description: "Master the basics of data science with Python and pandas",
    progress: 45,
    duration: "8 weeks",
    enrolled: 987,
    rating: 4.6,
    category: "Data Science"
  },
  {
    id: 3,
    title: "UI/UX Design Principles",
    description: "Create beautiful and functional user interfaces",
    progress: 90,
    duration: "6 weeks",
    enrolled: 756,
    rating: 4.9,
    category: "Design"
  }
];

const Courses = () => {
  return (
    <div className="p-8 ml-64 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">My Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:scale-105 transition-transform duration-200">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{course.title}</CardTitle>
                  <CardDescription className="mt-2">{course.description}</CardDescription>
                </div>
                <Badge variant="secondary">{course.category}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Progress</span>
                    <span className="text-sm font-medium">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
                <div className="flex justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.enrolled}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>{course.rating}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Courses;