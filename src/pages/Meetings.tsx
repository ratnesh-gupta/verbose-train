
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar as CalendarIcon, Clock, Users, Mic, Video, Phone } from "lucide-react";
import { format, isSameDay } from "date-fns";

const Meetings = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [meetings, setMeetings] = useState([
    {
      id: 1,
      title: "Team Standup",
      date: new Date(),
      time: "9:00 AM",
      duration: "30 min",
      attendees: 5,
      type: "video",
      status: "upcoming",
      description: "Daily team sync meeting"
    },
    {
      id: 2,
      title: "Client Presentation",
      date: new Date(),
      time: "2:00 PM",
      duration: "60 min",
      attendees: 8,
      type: "video",
      status: "upcoming",
      description: "Quarterly business review with key client"
    },
    {
      id: 3,
      title: "Project Review",
      date: new Date(Date.now() + 24 * 60 * 60 * 1000),
      time: "10:00 AM",
      duration: "45 min",
      attendees: 3,
      type: "audio",
      status: "scheduled",
      description: "Review project milestones and deliverables"
    }
  ]);
  const navigate = useNavigate();

  const getMeetingsForDate = (date: Date) => {
    return meetings.filter(meeting => isSameDay(meeting.date, date));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'scheduled':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'audio':
        return <Phone className="h-4 w-4" />;
      default:
        return <Mic className="h-4 w-4" />;
    }
  };

  const selectedMeetings = getMeetingsForDate(selectedDate);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Meetings</h1>
          <div className="flex space-x-3">
            <Button onClick={() => navigate('/dashboard')} variant="outline">
              Back to Dashboard
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Schedule Meeting
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CalendarIcon className="h-5 w-5 mr-2" />
                Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                className="rounded-md border"
                modifiers={{
                  hasMeeting: (date) => getMeetingsForDate(date).length > 0
                }}
                modifiersStyles={{
                  hasMeeting: {
                    backgroundColor: '#dbeafe',
                    color: '#1e40af',
                    fontWeight: 'bold'
                  }
                }}
              />
            </CardContent>
          </Card>

          {/* Meetings for Selected Date */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>
                Meetings for {format(selectedDate, 'MMMM d, yyyy')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedMeetings.length === 0 ? (
                <div className="text-center py-8">
                  <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No meetings scheduled for this date</p>
                  <Button className="mt-4">
                    <Plus className="h-4 w-4 mr-2" />
                    Schedule a Meeting
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedMeetings.map((meeting) => (
                    <div key={meeting.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold text-lg">{meeting.title}</h3>
                            <Badge className={getStatusColor(meeting.status)}>
                              {meeting.status}
                            </Badge>
                          </div>
                          <p className="text-gray-600 mb-3">{meeting.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {meeting.time} ({meeting.duration})
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-1" />
                              {meeting.attendees} attendees
                            </div>
                            <div className="flex items-center">
                              {getTypeIcon(meeting.type)}
                              <span className="ml-1 capitalize">{meeting.type}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button size="sm">
                            <Mic className="h-4 w-4 mr-2" />
                            Join
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* All Meetings Overview */}
        <Card>
          <CardHeader>
            <CardTitle>All Upcoming Meetings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {meetings.map((meeting) => (
                <div key={meeting.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{meeting.title}</h4>
                    <Badge className={getStatusColor(meeting.status)} variant="secondary">
                      {meeting.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{meeting.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{format(meeting.date, 'MMM d')} at {meeting.time}</span>
                    <div className="flex items-center">
                      {getTypeIcon(meeting.type)}
                      <span className="ml-1">{meeting.attendees}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Meetings;
