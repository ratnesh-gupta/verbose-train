
import { TrendingUp, Clock, Users, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const metrics = [
  {
    icon: Clock,
    value: "75%",
    label: "Time Saved on Meeting Notes",
    description: "Average time reduction across all user types",
    color: "text-blue-600"
  },
  {
    icon: TrendingUp,
    value: "92%",
    label: "Improved Meeting Productivity",
    description: "Users report better focus during meetings",
    color: "text-green-600"
  },
  {
    icon: Users,
    value: "100K+",
    label: "Active Users",
    description: "Professionals trust Fireflies.ai daily",
    color: "text-purple-600"
  },
  {
    icon: CheckCircle,
    value: "98%",
    label: "Accuracy Rate",
    description: "Industry-leading transcription accuracy",
    color: "text-orange-600"
  }
];

const chartData = [
  { month: "Jan", productivity: 65, satisfaction: 70 },
  { month: "Feb", productivity: 72, satisfaction: 75 },
  { month: "Mar", productivity: 78, satisfaction: 82 },
  { month: "Apr", productivity: 85, satisfaction: 88 },
  { month: "May", productivity: 89, satisfaction: 92 },
  { month: "Jun", productivity: 92, satisfaction: 95 }
];

export const SuccessMetrics = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Proven Results Across Industries
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how Fireflies.ai delivers measurable impact for professionals worldwide
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {metrics.map((metric, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className={`${metric.color} mb-4 flex justify-center`}>
                  <metric.icon className="h-8 w-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {metric.value}
                </div>
                <div className="font-semibold text-gray-900 mb-2">
                  {metric.label}
                </div>
                <p className="text-sm text-gray-600">
                  {metric.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Visual Chart Representation */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            User Productivity & Satisfaction Over Time
          </h3>
          
          <div className="flex justify-center items-end space-x-4 h-64">
            {chartData.map((data, index) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <div className="flex space-x-1">
                  <div 
                    className="w-6 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t"
                    style={{ height: `${data.productivity * 2}px` }}
                  ></div>
                  <div 
                    className="w-6 bg-gradient-to-t from-purple-500 to-purple-400 rounded-t"
                    style={{ height: `${data.satisfaction * 2}px` }}
                  ></div>
                </div>
                <div className="text-sm font-medium text-gray-700">
                  {data.month}
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-6 space-x-6">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-blue-400 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Productivity Increase</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-purple-400 rounded mr-2"></div>
              <span className="text-sm text-gray-700">User Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
