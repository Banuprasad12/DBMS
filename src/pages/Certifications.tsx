import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const certifications = [
  {
    id: 1,
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2024",
    status: "Completed",
    credentialId: "AWS-123456",
  },
  {
    id: 2,
    title: "Google Professional Cloud Architect",
    issuer: "Google Cloud",
    date: "2024",
    status: "In Progress",
    credentialId: "GCP-789012",
  },
  {
    id: 3,
    title: "Microsoft Azure Administrator",
    issuer: "Microsoft",
    date: "2023",
    status: "Completed",
    credentialId: "AZ-345678",
  }
];

const Certifications = () => {
  return (
    <div className="p-8 ml-64 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">Certifications</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert) => (
          <Card key={cert.id} className="hover:scale-105 transition-transform duration-200">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{cert.title}</CardTitle>
                <Badge variant={cert.status === "Completed" ? "success" : "secondary"}>
                  {cert.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" />
                  <span>{cert.issuer}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{cert.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Credential ID:</span>
                  <span className="text-sm">{cert.credentialId}</span>
                </div>
                <Button variant="outline" className="w-full">
                  View Certificate
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Certifications;