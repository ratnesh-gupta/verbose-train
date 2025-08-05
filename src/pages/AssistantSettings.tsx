
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";

const AssistantSettings = () => {
  const [user, setUser] = useState<any>(null);
  const [settings, setSettings] = useState({
    autoJoinMeetings: true,
    realTimeTranscription: true,
    speakerIdentification: true,
    generateSummaries: true,
    language: "en",
    summaryLength: [50],
    customPrompt: "",
    notificationPreferences: {
      meetingStarted: true,
      transcriptionComplete: true,
      summaryReady: true,
    }
  });
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const userData = localStorage.getItem('user');
    
    if (!isAuthenticated || !userData) {
      navigate('/signin');
      return;
    }
    
    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notificationPreferences: {
        ...prev.notificationPreferences,
        [key]: value
      }
    }));
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Assistant Settings</h1>
          <Button onClick={() => navigate('/dashboard')} variant="outline">
            Back to Dashboard
          </Button>
        </div>

        {/* Recording Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Recording & Transcription</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-join Meetings</Label>
                <p className="text-sm text-gray-500">Automatically join scheduled meetings</p>
              </div>
              <Switch 
                checked={settings.autoJoinMeetings}
                onCheckedChange={(value) => handleSettingChange('autoJoinMeetings', value)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Real-time Transcription</Label>
                <p className="text-sm text-gray-500">Enable live transcription during meetings</p>
              </div>
              <Switch 
                checked={settings.realTimeTranscription}
                onCheckedChange={(value) => handleSettingChange('realTimeTranscription', value)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Speaker Identification</Label>
                <p className="text-sm text-gray-500">Identify different speakers in transcripts</p>
              </div>
              <Switch 
                checked={settings.speakerIdentification}
                onCheckedChange={(value) => handleSettingChange('speakerIdentification', value)}
              />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Transcription Language</Label>
              <Select value={settings.language} onValueChange={(value) => handleSettingChange('language', value)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="de">German</SelectItem>
                  <SelectItem value="it">Italian</SelectItem>
                  <SelectItem value="pt">Portuguese</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* AI Summary Settings */}
        <Card>
          <CardHeader>
            <CardTitle>AI Summary & Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-generate Summaries</Label>
                <p className="text-sm text-gray-500">Automatically create meeting summaries</p>
              </div>
              <Switch 
                checked={settings.generateSummaries}
                onCheckedChange={(value) => handleSettingChange('generateSummaries', value)}
              />
            </div>

            <Separator />

            <div className="space-y-3">
              <Label>Summary Length</Label>
              <div className="px-3">
                <Slider
                  value={settings.summaryLength}
                  onValueChange={(value) => handleSettingChange('summaryLength', value)}
                  max={100}
                  min={10}
                  step={10}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Brief</span>
                  <span>Detailed</span>
                </div>
              </div>
              <p className="text-sm text-gray-500">Current: {settings.summaryLength[0]}% detail level</p>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Custom Summary Prompt</Label>
              <Textarea
                placeholder="Enter custom instructions for AI summaries (optional)"
                value={settings.customPrompt}
                onChange={(e) => handleSettingChange('customPrompt', e.target.value)}
                rows={3}
              />
              <p className="text-sm text-gray-500">Customize how the AI generates summaries</p>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Meeting Started</Label>
                <p className="text-sm text-gray-500">Notify when recording begins</p>
              </div>
              <Switch 
                checked={settings.notificationPreferences.meetingStarted}
                onCheckedChange={(value) => handleNotificationChange('meetingStarted', value)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Transcription Complete</Label>
                <p className="text-sm text-gray-500">Notify when transcription is finished</p>
              </div>
              <Switch 
                checked={settings.notificationPreferences.transcriptionComplete}
                onCheckedChange={(value) => handleNotificationChange('transcriptionComplete', value)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Summary Ready</Label>
                <p className="text-sm text-gray-500">Notify when AI summary is generated</p>
              </div>
              <Switch 
                checked={settings.notificationPreferences.summaryReady}
                onCheckedChange={(value) => handleNotificationChange('summaryReady', value)}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end space-x-4">
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            Cancel
          </Button>
          <Button>Save Settings</Button>
        </div>
      </div>
    </div>
  );
};

export default AssistantSettings;
