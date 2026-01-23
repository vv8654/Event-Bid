import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, ArrowRight, Plus } from "lucide-react";
import { Link } from "wouter";
import { MOCK_EVENTS } from "@/lib/mock-data";

export default function Home() {
  const [filter, setFilter] = useState<"upcoming" | "past">("upcoming");

  const filteredEvents = MOCK_EVENTS.filter(event => event.status === filter);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="mb-12 text-center md:text-left">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Welcome back, Varun.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mb-8">
            You have <span className="text-primary font-semibold">
              {MOCK_EVENTS.filter(e => e.status === 'upcoming').length} upcoming events
            </span> this week. 
            Everything is on track.
          </p>
        </motion.div>
      </section>

      {/* Events Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-serif font-semibold">Your Events</h2>
          <div className="flex p-1 bg-muted rounded-full w-fit">
            <Button 
              variant="ghost" 
              size="sm" 
              className={`rounded-full px-6 transition-all duration-200 ${filter === 'upcoming' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              onClick={() => setFilter('upcoming')}
            >
              Upcoming
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={`rounded-full px-6 transition-all duration-200 ${filter === 'past' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              onClick={() => setFilter('past')}
            >
              Past
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Create New Card (Only show for upcoming) */}
          {filter === 'upcoming' && (
            <Link href="/create">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="h-full min-h-[300px] border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center p-6 text-center hover:border-primary/50 hover:bg-accent/50 transition-all cursor-pointer group"
              >
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Plus className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Host an Event</h3>
                <p className="text-muted-foreground text-sm">Create a new invite, track RSVPs, and gather your people.</p>
              </motion.div>
            </Link>
          )}

          {/* Event Cards */}
          {filteredEvents.map((event, index) => (
            <Link key={event.id} href={`/event/${event.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="overflow-hidden h-full border-0 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="backdrop-blur-md bg-white/90 text-foreground font-medium">
                        {event.guests.filter(g => g.status === 'going').length} Going
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="font-serif text-xl line-clamp-1">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 pb-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} • {event.time}</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      <span className="line-clamp-1">{event.location}</span>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-4 border-t border-border/30 mt-2">
                     <div className="flex -space-x-2 mr-auto">
                        {event.guests.slice(0,3).map(g => (
                          <div key={g.id} className="w-8 h-8 rounded-full border-2 border-white bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                            {g.avatar}
                          </div>
                        ))}
                        {event.guests.length > 3 && (
                          <div className="w-8 h-8 rounded-full border-2 border-white bg-secondary flex items-center justify-center text-xs font-medium text-secondary-foreground">
                            +{event.guests.length - 3}
                          </div>
                        )}
                     </div>
                     <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 p-0 font-medium">
                        Manage <ArrowRight className="w-4 h-4 ml-1" />
                     </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}

