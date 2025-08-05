
import { Target, Eye, Users, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const team = [
  {
    name: "Krish Ramineni",
    role: "CEO & Co-Founder",
    bio: "Former product manager with a passion for AI and productivity tools. Led teams at major tech companies before founding Fireflies.ai.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
  },
  {
    name: "Sam Udotong",
    role: "CTO & Co-Founder", 
    bio: "AI researcher and engineer with 10+ years in machine learning. Previously worked on speech recognition systems at leading tech companies.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
  },
  {
    name: "Dr. Sarah Kim",
    role: "Head of AI Research",
    bio: "PhD in Computer Science specializing in NLP. Published researcher with expertise in conversation analysis and meeting intelligence.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b15c?w=200&h=200&fit=crop&crop=face"
  },
  {
    name: "Michael Johnson",
    role: "VP of Engineering",
    bio: "15+ years building scalable systems. Expert in distributed systems and real-time audio processing technologies.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face"
  }
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To make every meeting more productive and actionable by leveraging AI to capture, analyze, and summarize conversations across all professional contexts."
  },
  {
    icon: Eye,
    title: "Our Vision", 
    description: "A world where professionals never lose important meeting insights and can focus on meaningful conversations instead of taking notes."
  },
  {
    icon: Users,
    title: "Our Values",
    description: "Privacy-first, user-centric design with enterprise-grade security. We believe technology should enhance human collaboration, not replace it."
  },
  {
    icon: Award,
    title: "Our Commitment",
    description: "Continuous innovation in AI and speech recognition while maintaining the highest standards of security and compliance for all industries."
  }
];

export const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            About Fireflies.ai
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Founded by AI experts and productivity enthusiasts, we're on a mission to transform 
            how professionals capture and act on meeting conversations.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardContent className="p-6">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-4 rounded-full w-fit mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Team Section */}
        <div>
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-12">
            Meet Our Leadership Team
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 bg-white">
                <CardContent className="p-6">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="h-24 w-24 rounded-full object-cover mx-auto mb-4"
                  />
                  <h4 className="text-lg font-bold text-gray-900 mb-1">
                    {member.name}
                  </h4>
                  <p className="text-blue-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Company Stats */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-8">Our Impact</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold mb-2">100K+</div>
              <div className="text-blue-100">Active Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">5M+</div>
              <div className="text-blue-100">Meetings Recorded</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Enterprise Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
