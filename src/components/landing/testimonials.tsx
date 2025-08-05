
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Dr. Sarah Johnson",
    role: "Internal Medicine Physician",
    company: "City General Hospital",
    content: "Fireflies.ai has revolutionized how I document patient consultations. The HIPAA compliance gives me peace of mind, and I save hours each week on notes.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Michael Chen",
    role: "Senior Software Engineer",
    company: "Tech Innovations Inc.",
    content: "Our sprint planning meetings are so much more productive now. Having searchable transcripts of technical discussions has improved our documentation significantly.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Lisa Rodriguez",
    role: "Elementary School Principal",
    company: "Riverside Elementary",
    content: "Parent-teacher conferences are streamlined now. Teachers can focus on the conversation while Fireflies captures everything. Parents love getting the summaries too.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b15c?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "David Park",
    role: "HR Director",
    company: "Global Solutions Corp",
    content: "Interview documentation has never been easier. The AI summaries help us make better hiring decisions and maintain consistent evaluation standards.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Dr. Emily Watson",
    role: "Chief of Staff",
    company: "Metropolitan Medical Center",
    content: "Team meetings are more efficient, and compliance documentation is automatic. It's become an essential tool for our healthcare operations.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "James Thompson",
    role: "IT Manager",
    company: "Digital Dynamics",
    content: "Client requirement meetings used to be a nightmare to document. Now we have perfect records of every discussion, and our project success rate has improved dramatically.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Professionals Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See what industry professionals are saying about their experience with Fireflies.ai
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                
                <Quote className="h-8 w-8 text-gray-300 mb-4" />
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.company}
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
