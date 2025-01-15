import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, MapPin, Building, Calendar } from "lucide-react";

const Profile = () => {
  return (
    <div className="p-10 pl-80 pr-10 max-w-[1800px] mx-auto animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <Card className="mb-8">
          <CardContent className="pt-8">
            <div className="flex flex-col items-center md:flex-row md:items-start gap-8">
              <Avatar className="w-40 h-40">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-3">John Doe</h1>
                <p className="text-xl text-muted-foreground mb-6">Full Stack Developer</p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-6">
                  <Badge variant="secondary" className="text-base px-4 py-1">React</Badge>
                  <Badge variant="secondary" className="text-base px-4 py-1">Node.js</Badge>
                  <Badge variant="secondary" className="text-base px-4 py-1">TypeScript</Badge>
                  <Badge variant="secondary" className="text-base px-4 py-1">Python</Badge>
                </div>
                <div className="flex flex-wrap gap-6 justify-center md:justify-start text-base text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Building className="w-5 h-5" />
                    <span>Tech Corp Inc.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    <span>San Francisco, CA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>Joined 2023</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="h-[400px]">
            <CardHeader>
              <CardTitle className="text-2xl">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Button variant="outline" className="w-full h-14 text-lg">
                <Mail className="w-6 h-6 mr-3" />
                john.doe@example.com
              </Button>
              <Button variant="outline" className="w-full h-14 text-lg">
                <Github className="w-6 h-6 mr-3" />
                github.com/johndoe
              </Button>
              <Button variant="outline" className="w-full h-14 text-lg">
                <Linkedin className="w-6 h-6 mr-3" />
                linkedin.com/in/johndoe
              </Button>
            </CardContent>
          </Card>

          <Card className="h-[400px]">
            <CardHeader>
              <CardTitle className="text-2xl">Learning Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-secondary rounded-xl">
                  <div className="text-4xl font-bold mb-2">12</div>
                  <div className="text-base text-muted-foreground">Courses Completed</div>
                </div>
                <div className="text-center p-6 bg-secondary rounded-xl">
                  <div className="text-4xl font-bold mb-2">4</div>
                  <div className="text-base text-muted-foreground">Certifications</div>
                </div>
                <div className="text-center p-6 bg-secondary rounded-xl">
                  <div className="text-4xl font-bold mb-2">156</div>
                  <div className="text-base text-muted-foreground">Hours Learned</div>
                </div>
                <div className="text-center p-6 bg-secondary rounded-xl">
                  <div className="text-4xl font-bold mb-2">8</div>
                  <div className="text-base text-muted-foreground">Workshops Attended</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;