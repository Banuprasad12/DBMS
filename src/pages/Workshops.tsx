import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const workshops = [
  {
    id: 1,
    title: "Design Thinking Workshop",
    date: "March 15, 2024",
    time: "10:00 AM - 4:00 PM",
    location: "Virtual",
    status: "Upcoming",
    category: "Design"
  },
  {
    id: 2,
    title: "Agile Development Practices",
    date: "March 20, 2024",
    time: "9:00 AM - 5:00 PM",
    location: "Tech Hub, Building A",
    status: "Open",
    category: "Development"
  },
  {
    id: 3,
    title: "Data Analytics with Python",
    date: "March 25, 2024",
    time: "2:00 PM - 6:00 PM",
    location: "Virtual",
    status: "Full",
    category: "Data Science"
  }
];

const Workshops = () => {
  return (
    <div className="p-8 ml-64 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">Workshops</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workshops.map((workshop) => (
          <Card key={workshop.id} className="hover:scale-105 transition-transform duration-200">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{workshop.title}</CardTitle>
                <Badge 
                  variant={
                    workshop.status === "Upcoming" ? "default" :
                    workshop.status === "Open" ? "secondary" : "outline"
                  }
                >
                  {workshop.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>{workshop.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>{workshop.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{workshop.location}</span>
                </div>
                <Badge variant="outline" className="mt-2">
                  {workshop.category}
                </Badge>
                <Button 
                  className="w-full mt-4"
                  variant={workshop.status === "Full" ? "secondary" : "default"}
                  disabled={workshop.status === "Full"}
                >
                  {workshop.status === "Full" ? "Workshop Full" : "Register Now"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Workshops;