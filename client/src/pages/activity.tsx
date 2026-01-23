import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_EVENTS } from "@/lib/mock-data";
import { CheckCircle, Mail, Send, MessageSquare } from "lucide-react";

export default function Activity() {
  const activities = [
    { id: 1, user: "Alex Chen", action: "RSVP'd Going", event: "Varun's 30th Birthday Dinner", time: "2h ago", icon: <CheckCircle className="w-4 h-4 text-green-500" /> },
    { id: 2, user: "Sarah Jones", action: "commented: 'Can't wait!'", event: "Varun's 30th Birthday Dinner", time: "5h ago", icon: <MessageSquare className="w-4 h-4 text-blue-500" /> },
    { id: 3, user: "Event System", action: "Reminder email sent to 3 guests", event: "Varun's 30th Birthday Dinner", time: "1d ago", icon: <Send className="w-4 h-4 text-muted-foreground" /> },
    { id: 4, user: "Jessica", action: "Created new event", event: "Baby Shower for Emily", time: "2d ago", icon: <Plus className="w-4 h-4 text-primary" /> },
    { id: 5, user: "Mike Ross", action: "RSVP'd Maybe", event: "Varun's 30th Birthday Dinner", time: "2d ago", icon: <HelpCircle className="w-4 h-4 text-amber-500" /> },
  ];

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-serif font-bold">Activity Feed</h1>
          <Badge variant="outline" className="bg-background">All Events</Badge>
        </div>

        <Card className="border-0 shadow-sm overflow-hidden">
          <CardContent className="p-0 divide-y divide-border/50">
            {activities.map((item) => (
              <div key={item.id} className="flex items-start gap-4 p-6 hover:bg-muted/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-bold shadow-sm shrink-0">
                  {item.user.charAt(0)}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">
                    {item.user} <span className="text-muted-foreground font-normal">{item.action}</span>
                  </p>
                  <p className="text-xs text-primary font-medium">{item.event}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
                <div className="p-2 bg-muted/50 rounded-full">
                  {item.icon}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

import { HelpCircle, Plus } from "lucide-react";
