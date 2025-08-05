
import { GraduationCap, Stethoscope, Code, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const personas = [
  {
    icon: GraduationCap,
    title: "Teachers & Educators",
    description: "Transform classroom discussions and parent meetings into actionable insights",
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600",
    useCases: [
      "Record and transcribe parent-teacher conferences",
      "Capture student discussion insights",
      "Generate meeting summaries for administrative reviews",
      "Track action items from faculty meetings"
    ],
    benefits: [
      "Save 3+ hours weekly on meeting notes",
      "Improve parent communication",
      "Better student outcome tracking"
    ]
  },
  {
    icon: Stethoscope,
    title: "Healthcare Professionals",
    description: "HIPAA-compliant meeting assistance for medical consultations and team discussions",
    color: "bg-green-50 border-green-200",
    iconColor: "text-green-600",
    useCases: [
      "Document patient consultation summaries",
      "Record interdisciplinary team meetings",
      "Capture care plan discussions",
      "Maintain compliance with medical records"
    ],
    benefits: [
      "HIPAA compliant and secure",
      "Reduce documentation time by 40%",
      "Improve patient care coordination"
    ]
  },
  {
    icon: Code,
    title: "IT Professionals",
    description: "Streamline technical meetings, code reviews, and project planning sessions",
    color: "bg-purple-50 border-purple-200",
    iconColor: "text-purple-600",
    useCases: [
      "Document technical requirement meetings",
      "Record code review sessions",
      "Capture client feedback and specifications",
      "Track project milestone discussions"
    ],
    benefits: [
      "Faster project delivery",
      "Better requirement documentation",
      "Improved team collaboration"
    ]
  },
  {
    icon: Users,
    title: "HR Professionals",
    description: "Enhance recruitment, performance reviews, and employee engagement meetings",
    color: "bg-orange-50 border-orange-200",
    iconColor: "text-orange-600",
    useCases: [
      "Record and analyze interview sessions",
      "Document performance review meetings",
      "Capture employee feedback sessions",
      "Track training and development discussions"
    ],
    benefits: [
      "Improve hiring decisions",
      "Better employee development tracking",
      "Enhanced compliance documentation"
    ]
  }
];

export const UserPersonas = () => {
  return (
    <section id="personas" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Tailored Solutions for Every Professional
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how Fireflies.ai adapts to the unique needs of different professions, 
            delivering specialized value for each role.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {personas.map((persona, index) => (
            <Card key={index} className={`${persona.color} hover:shadow-lg transition-all duration-300`}>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-white p-3 rounded-lg shadow-sm mr-4">
                    <persona.icon className={`h-8 w-8 ${persona.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{persona.title}</h3>
                    <p className="text-gray-600 mt-1">{persona.description}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Common Use Cases:</h4>
                    <ul className="space-y-2">
                      {persona.useCases.map((useCase, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-700">
                          <div className="h-1.5 w-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          {useCase}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                    <div className="flex flex-wrap gap-2">
                      {persona.benefits.map((benefit, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
