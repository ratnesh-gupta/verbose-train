
import { 
  Mic, 
  Brain, 
  Search, 
  Share2, 
  Smartphone, 
  Shield, 
  Zap,
  Users
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Mic,
    title: "Automatic Recording & Transcription",
    description: "Automatically joins meetings across platforms, provides real-time transcription with speaker identification, and securely stores all recordings.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: Brain,
    title: "AI-Powered Summaries",
    description: "Generate concise meeting summaries with key points, action items, and decisions. Customize templates for different meeting types.",
    color: "bg-purple-100 text-purple-600"
  },
  {
    icon: Search,
    title: "Search & Retrieval",
    description: "Full-text search across all meeting transcripts and recordings. Advanced filtering by date, participants, keywords, and topics.",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Share2,
    title: "Collaboration & Sharing",
    description: "Secure sharing options with role-based access control. Add comments, timestamps, and collaborate on meeting insights.",
    color: "bg-orange-100 text-orange-600"
  },
  {
    icon: Zap,
    title: "Workflow Integrations",
    description: "Seamlessly integrate with calendar apps, CRM systems, and project management tools. Automate follow-up actions.",
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    icon: Smartphone,
    title: "Mobile & Browser Accessibility",
    description: "Access from any device with responsive design. Native mobile apps for iOS and Android with offline capabilities.",
    color: "bg-indigo-100 text-indigo-600"
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description: "HIPAA compliant with end-to-end encryption. Complete audit logs and enterprise-grade security features.",
    color: "bg-red-100 text-red-600"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Share insights across teams, create meeting libraries, and maintain organizational knowledge bases.",
    color: "bg-pink-100 text-pink-600"
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Every Professional
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From automatic transcription to AI-powered insights, Fireflies.ai transforms 
            how you capture, analyze, and act on meeting conversations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-sm">
              <CardContent className="p-6">
                <div className={`${feature.color} p-3 rounded-lg w-fit mb-4`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
