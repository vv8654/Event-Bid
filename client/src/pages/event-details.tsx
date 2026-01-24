import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRoute } from "wouter";
import { MOCK_EVENTS } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { Calendar, MapPin, CheckCircle, XCircle, HelpCircle, Send, Share2, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function EventDetails() {
  const [, params] = useRoute("/event/:id");
  const { toast } = useToast();
  
  // Demo Mode State: Toggle between Host View and Guest View
  const [viewMode, setViewMode] = useState<"host" | "guest">("host");
  const [rsvpStatus, setRsvpStatus] = useState<string | null>(null);
  
  // Update Message State
  const [updateMessage, setUpdateMessage] = useState("");
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);

  const eventId = params?.id || "1";
  const event = MOCK_EVENTS.find(e => e.id === eventId) || MOCK_EVENTS[0];

  const handleRSVP = (status: string) => {
    setRsvpStatus(status);
    toast({
      title: "RSVP Sent!",
      description: `You responded: ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      variant: "default",
    });
  };

  const handleSendUpdate = () => {
     setIsUpdateDialogOpen(false);
     setUpdateMessage("");
     toast({
        title: "Update Sent",
        description: `Message sent to ${event.guests.length} guests.`,
     });
  };

  const stats = {
    going: event.guests.filter(g => g.status === 'going').length,
    maybe: event.guests.filter(g => g.status === 'maybe').length,
    no: event.guests.filter(g => g.status === 'no').length,
    invited: event.guests.length,
    responseRate: event.guests.length > 0 
      ? Math.round(((event.guests.filter(g => g.status !== 'invited').length) / event.guests.length) * 100)
      : 0,
    attendanceProbability: event.guests.length > 0
      ? Math.round(((event.guests.filter(g => g.status === 'going').length + (event.guests.filter(g => g.status === 'maybe').length * 0.5)) / event.guests.length) * 100)
      : 0
  };

  const getProbabilityLabel = (prob: number) => {
    if (prob >= 80) return { label: "High Confidence", color: "text-green-600", bg: "bg-green-50" };
    if (prob >= 50) return { label: "Likely", color: "text-amber-600", bg: "bg-amber-50" };
    return { label: "Low Certainty", color: "text-muted-foreground", bg: "bg-muted" };
  };

  const probInfo = getProbabilityLabel(stats.attendanceProbability);

  return (
    <Layout>
      {/* Demo Controls - Not part of real app UI */}
      <div className="fixed bottom-4 right-4 z-50 bg-foreground text-background px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 text-sm font-medium animate-in fade-in slide-in-from-bottom-4">
        <span className="text-muted-foreground">Demo View:</span>
        <button 
          onClick={() => setViewMode("host")}
          className={`px-3 py-1 rounded-full transition-colors ${viewMode === 'host' ? 'bg-primary text-white' : 'hover:bg-muted/20'}`}
        >
          Host
        </button>
        <button 
          onClick={() => setViewMode("guest")}
          className={`px-3 py-1 rounded-full transition-colors ${viewMode === 'guest' ? 'bg-primary text-white' : 'hover:bg-muted/20'}`}
        >
          Guest
        </button>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content (Left Col) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl overflow-hidden shadow-lg aspect-video relative group"
            >
              <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                <div className="text-white">
                  <Badge className="mb-2 bg-primary hover:bg-primary border-none text-white px-3 py-1">
                    {event.status === 'upcoming' ? 'Upcoming' : 'Past'}
                  </Badge>
                  <h1 className="text-3xl md:text-5xl font-serif font-bold mb-2 shadow-sm tracking-tight">{event.title}</h1>
                  <p className="text-white/90 font-medium flex items-center gap-2 text-lg">
                    Hosted by {event.host}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Event Info */}
            <Card className="border-0 shadow-sm bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6 md:p-8 space-y-8">
                <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between border-b border-border/50 pb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Date & Time</h3>
                      <p className="text-muted-foreground text-base">
                        {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        <br />
                        {event.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Location</h3>
                      <p className="text-muted-foreground text-base">
                        {event.location}
                        <br />
                        <Dialog>
                          <DialogTrigger asChild>
                            <button className="text-primary hover:underline text-sm font-medium">View Map</button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="font-serif">Event Location</DialogTitle>
                              <DialogDescription>{event.location}</DialogDescription>
                            </DialogHeader>
                            <div className="aspect-video w-full rounded-lg overflow-hidden border border-border bg-muted relative">
                              <img 
                                src={`https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&auto=format&fit=crop`} 
                                alt="Map placeholder" 
                                className="w-full h-full object-cover grayscale opacity-50"
                              />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="bg-background/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-border flex flex-col items-center gap-2">
                                  <MapPin className="w-8 h-8 text-primary animate-bounce" />
                                  <span className="font-medium text-sm">Map preview for {event.location}</span>
                                  <Button variant="outline" size="sm" className="mt-2 rounded-full" onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`, '_blank')}>
                                    Open in Google Maps
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-2xl mb-4">About this event</h3>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap text-lg">
                    {event.description}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Host View: Activity Feed */}
            {viewMode === "host" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-2xl">Recent Activity</h3>
                  <Button variant="ghost" className="text-primary hover:text-primary/80">View All</Button>
                </div>
                <Card className="border-0 shadow-sm overflow-hidden">
                   <CardContent className="p-0 divide-y divide-border/50">
                      {[
                        { user: "Alex Chen", action: "RSVP'd Going", time: "2h ago", icon: <CheckCircle className="w-4 h-4 text-green-500" /> },
                        { user: "Sarah Jones", action: "commented: 'Can't wait!'", time: "5h ago", icon: <Mail className="w-4 h-4 text-blue-500" /> },
                        { user: "Event System", action: "Reminder email sent to 3 guests", time: "1d ago", icon: <Send className="w-4 h-4 text-muted-foreground" /> }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors">
                           <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-bold shadow-sm">
                              {item.user.charAt(0)}
                           </div>
                           <div className="flex-1">
                              <p className="text-sm font-medium flex items-center gap-2">
                                 {item.user} <span className="text-muted-foreground font-normal">{item.action.replace(item.user, "")}</span>
                              </p>
                              <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                           </div>
                           <div className="p-2 bg-muted/50 rounded-full">
                              {item.icon}
                           </div>
                        </div>
                      ))}
                   </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Sidebar (Right Col) */}
          <div className="space-y-6">
            
            {/* GUEST VIEW: RSVP Card */}
            {viewMode === "guest" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key="guest-rsvp"
                className="sticky top-24"
              >
                <Card className="border-primary/20 shadow-lg ring-1 ring-primary/10 overflow-hidden">
                  <div className="bg-primary/5 p-6 text-center border-b border-primary/10">
                    <h3 className="font-serif font-bold text-xl text-primary mb-1">Are you attending?</h3>
                    <p className="text-sm text-muted-foreground">Please respond by {new Date(event.date).toLocaleDateString()}</p>
                  </div>
                  <CardContent className="p-6 space-y-6">
                     <div className="grid grid-cols-3 gap-3">
                        <Button 
                          variant={rsvpStatus === 'going' ? 'default' : 'outline'} 
                          className={`flex flex-col h-24 gap-2 rounded-xl transition-all ${rsvpStatus === 'going' ? 'bg-primary text-white scale-105 shadow-md' : 'hover:border-primary/50'}`}
                          onClick={() => handleRSVP('going')}
                        >
                          <CheckCircle className={`w-8 h-8 ${rsvpStatus === 'going' ? 'fill-current' : ''}`} />
                          <span className="font-semibold">Yes</span>
                        </Button>
                        <Button 
                          variant={rsvpStatus === 'maybe' ? 'default' : 'outline'} 
                          className={`flex flex-col h-24 gap-2 rounded-xl transition-all ${rsvpStatus === 'maybe' ? 'bg-accent text-accent-foreground border-accent scale-105 shadow-md' : 'hover:border-accent'}`}
                          onClick={() => handleRSVP('maybe')}
                        >
                          <HelpCircle className={`w-8 h-8 ${rsvpStatus === 'maybe' ? 'fill-current' : ''}`} />
                          <span className="font-semibold">Maybe</span>
                        </Button>
                        <Button 
                          variant={rsvpStatus === 'no' ? 'default' : 'outline'} 
                          className={`flex flex-col h-24 gap-2 rounded-xl transition-all ${rsvpStatus === 'no' ? 'bg-muted text-muted-foreground scale-105 shadow-md' : 'hover:bg-muted/50'}`}
                          onClick={() => handleRSVP('no')}
                        >
                          <XCircle className={`w-8 h-8 ${rsvpStatus === 'no' ? 'fill-current' : ''}`} />
                          <span className="font-semibold">No</span>
                        </Button>
                     </div>
                     {rsvpStatus === 'going' && (
                       <motion.div 
                          initial={{ height: 0, opacity: 0 }} 
                          animate={{ height: 'auto', opacity: 1 }} 
                          className="bg-green-50 text-green-700 p-4 rounded-lg text-center text-sm font-medium border border-green-100"
                        >
                          Yay! Can't wait to see you there! 🎉
                       </motion.div>
                     )}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* HOST VIEW: Stats Card */}
            {viewMode === "host" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key="host-stats"
              >
                <Card className="border-0 shadow-md bg-card">
                  <CardContent className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg">Guest List</h3>
                      <Badge variant="outline" className="font-mono bg-background">{stats.responseRate}% Responded</Badge>
                    </div>

                    {/* Attendance Probability Insight */}
                    <div className={`p-4 rounded-xl border border-border/50 ${probInfo.bg} transition-all`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Attendance Probability</span>
                        <span className={`text-sm font-bold ${probInfo.color}`}>{probInfo.label}</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-serif font-bold tracking-tight">{stats.attendanceProbability}%</span>
                        <span className="text-sm text-muted-foreground">estimated turnout</span>
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-2 leading-tight">
                        Based on current RSVPs (Yes = 100%, Maybe = 50%)
                      </p>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="space-y-3">
                      <div className="flex h-4 rounded-full overflow-hidden bg-muted/50">
                        {stats.invited > 0 ? (
                          <>
                            <div style={{ width: `${(stats.going / stats.invited) * 100}%` }} className="bg-primary transition-all duration-1000" />
                            <div style={{ width: `${(stats.maybe / stats.invited) * 100}%` }} className="bg-accent transition-all duration-1000" />
                            <div style={{ width: `${(stats.no / stats.invited) * 100}%` }} className="bg-gray-400 transition-all duration-1000" />
                          </>
                        ) : (
                          <div className="w-full bg-muted/20" />
                        )}
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground px-1 font-medium">
                         <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-primary" /> {stats.going} Going</span>
                         <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-accent" /> {stats.maybe} Maybe</span>
                         <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-gray-400" /> {stats.no} No</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                       <Dialog open={isUpdateDialogOpen} onOpenChange={setIsUpdateDialogOpen}>
                        <DialogTrigger asChild>
                           <Button className="w-full shadow-sm" variant="default">
                              <Send className="w-4 h-4 mr-2" /> Send Update
                           </Button>
                        </DialogTrigger>
                        <DialogContent>
                           <DialogHeader>
                              <DialogTitle>Send Update to Guests</DialogTitle>
                              <DialogDescription>
                                 This message will be emailed to all {stats.going} guests attending.
                              </DialogDescription>
                           </DialogHeader>
                           <div className="py-4">
                              <Label htmlFor="message" className="mb-2 block">Message</Label>
                              <Textarea 
                                 id="message" 
                                 placeholder="Hey everyone, just a reminder about parking..." 
                                 value={updateMessage}
                                 onChange={(e) => setUpdateMessage(e.target.value)}
                                 className="min-h-[100px]"
                              />
                           </div>
                           <DialogFooter>
                              <Button variant="outline" onClick={() => setIsUpdateDialogOpen(false)}>Cancel</Button>
                              <Button onClick={handleSendUpdate} disabled={!updateMessage}>Send Message</Button>
                           </DialogFooter>
                        </DialogContent>
                       </Dialog>
                      
                      <Button className="w-full" variant="outline" onClick={() => toast({ title: "Link Copied", description: "Event link copied to clipboard" })}>
                        <Share2 className="w-4 h-4 mr-2" /> Invite
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            
            {/* Guest List List */}
            <Card className="border-0 shadow-sm overflow-hidden">
               <CardContent className="p-0">
                  <div className="p-4 border-b border-border bg-muted/20 flex justify-between items-center">
                    <h4 className="font-semibold text-sm">All Guests</h4>
                    <span className="text-xs font-medium bg-muted px-2 py-1 rounded-full">{event.guests.length} invited</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {event.guests.map((guest) => (
                      <div key={guest.id} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors border-b border-border/40 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-white border border-border flex items-center justify-center text-xs font-bold text-muted-foreground shadow-sm">
                            {guest.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-medium leading-none mb-1">{guest.name}</p>
                            <p className="text-xs text-muted-foreground capitalize">{guest.status}</p>
                          </div>
                        </div>
                        <div className="">
                          {guest.status === 'going' && <CheckCircle className="w-5 h-5 text-primary fill-primary/10" />}
                          {guest.status === 'maybe' && <HelpCircle className="w-5 h-5 text-accent-foreground fill-accent/20" />}
                          {guest.status === 'no' && <XCircle className="w-5 h-5 text-muted-foreground/50" />}
                          {guest.status === 'invited' && <Mail className="w-4 h-4 text-muted-foreground/30" />}
                        </div>
                      </div>
                    ))}
                  </div>
               </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </Layout>
  );
}
