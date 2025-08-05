
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const blogPosts = [
  {
    title: "10 Meeting Productivity Tips for Remote Teams",
    excerpt: "Discover proven strategies to make your virtual meetings more engaging and productive, with insights from leading remote-first companies.",
    category: "Productivity",
    readTime: "5 min read",
    date: "Jan 15, 2024",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=250&fit=crop",
    featured: true
  },
  {
    title: "HIPAA Compliance in Healthcare Meetings: A Complete Guide",
    excerpt: "Everything healthcare professionals need to know about maintaining compliance while using digital meeting tools and AI transcription services.",
    category: "Healthcare",
    readTime: "8 min read", 
    date: "Jan 12, 2024",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop"
  },
  {
    title: "AI-Powered Meeting Analysis: The Future of Business Intelligence",
    excerpt: "How artificial intelligence is transforming meeting insights and what it means for decision-making in modern organizations.",
    category: "AI & Technology",
    readTime: "6 min read",
    date: "Jan 10, 2024", 
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop"
  },
  {
    title: "Parent-Teacher Conference Best Practices in the Digital Age",
    excerpt: "Modern approaches to conducting effective parent-teacher meetings, including digital tools and communication strategies.",
    category: "Education",
    readTime: "4 min read",
    date: "Jan 8, 2024",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop"
  },
  {
    title: "Interview Documentation: HR Best Practices for 2024",
    excerpt: "How HR professionals can improve their interview processes with better documentation and AI-assisted candidate evaluation.",
    category: "Human Resources",
    readTime: "7 min read",
    date: "Jan 5, 2024",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
  },
  {
    title: "Technical Meeting Documentation for IT Teams",
    excerpt: "Strategies for capturing technical discussions, code reviews, and architectural decisions in software development meetings.",
    category: "IT & Development",
    readTime: "6 min read",
    date: "Jan 3, 2024",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop"
  }
];

export const Blog = () => {
  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Resources & Insights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest tips, best practices, and industry insights 
            to maximize your meeting productivity.
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="h-64 md:h-full w-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center mb-4">
                  <Badge className="bg-blue-100 text-blue-800 mr-3">
                    Featured
                  </Badge>
                  <Badge variant="outline">
                    {blogPosts[0].category}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {blogPosts[0].title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-2" />
                    {blogPosts[0].date}
                    <Clock className="h-4 w-4 ml-4 mr-2" />
                    {blogPosts[0].readTime}
                  </div>
                  <Button variant="outline" className="group">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.slice(1).map((post, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-48 w-full object-cover"
                />
                <div className="p-6">
                  <Badge variant="outline" className="mb-3">
                    {post.category}
                  </Badge>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      {post.date}
                      <Clock className="h-3 w-3 ml-3 mr-1" />
                      {post.readTime}
                    </div>
                    <Button variant="ghost" size="sm" className="group">
                      Read
                      <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            View All Articles
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};
