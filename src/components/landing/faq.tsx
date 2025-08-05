
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const faqs = [
  {
    question: "How does Fireflies.ai ensure the security and privacy of my meetings?",
    answer: "We employ enterprise-grade security with end-to-end encryption, HIPAA compliance, and SOC 2 Type II certification. All data is stored in secure cloud environments with regular security audits and complete audit logs."
  },
  {
    question: "Which meeting platforms does Fireflies.ai support?",
    answer: "Fireflies.ai integrates with all major platforms including Zoom, Microsoft Teams, Google Meet, WebEx, GoToMeeting, and many others. We also support dial-in numbers for traditional conference calls."
  },
  {
    question: "How accurate is the transcription service?",
    answer: "Our AI-powered transcription achieves 98% accuracy in optimal conditions. The accuracy improves over time as our system learns from your specific vocabulary and speaking patterns."
  },
  {
    question: "Can I customize the meeting summaries for my specific needs?",
    answer: "Yes! You can create custom templates for different meeting types, specify key topics to focus on, and set up automated action item extraction based on your preferences."
  },
  {
    question: "Is there a limit to meeting duration or storage?",
    answer: "Meeting duration limits and storage capacity depend on your plan. Our Enterprise plan offers unlimited meeting duration and storage. Contact us for specific requirements."
  },
  {
    question: "How does the mobile app work offline?",
    answer: "The mobile app can record meetings offline and sync transcriptions when you reconnect to the internet. You can also access previously downloaded meeting summaries without an internet connection."
  },
  {
    question: "What integrations are available with other tools?",
    answer: "We integrate with 40+ popular tools including Salesforce, HubSpot, Slack, Notion, Asana, Trello, and most calendar applications. Custom integrations are available for Enterprise customers."
  },
  {
    question: "How do I get started with Fireflies.ai?",
    answer: "Simply sign up for a free trial, connect your calendar, and Fireflies will automatically join and record your meetings. Setup takes less than 2 minutes with no technical knowledge required."
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Get answers to common questions about Fireflies.ai
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-0">
                <button
                  className="w-full text-left p-6 hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => toggleFAQ(index)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    {openIndex === index ? (
                      <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                    )}
                  </div>
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
