import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus, Calendar, Bell, Menu, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Alex Chen RSVP'd Going", subtext: "Varun's 30th Birthday Dinner • 2h ago", unread: true },
    { id: 2, text: "New Comment from Sarah", subtext: "\"Can't wait for the dinner!\" • 5h ago", unread: true },
    { id: 3, text: "Reminder Sent", subtext: "System sent reminders to 3 guests • 1d ago", unread: true },
  ]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <a className="font-serif text-2xl font-bold text-primary tracking-tight flex items-center gap-2">
              <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-lg">E</span>
              Evite
            </a>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/">
              <a className={`text-sm font-medium transition-colors hover:text-primary ${location === "/" ? "text-primary" : "text-muted-foreground"}`}>
                Dashboard
              </a>
            </Link>
            <Link href="/create">
              <a className={`text-sm font-medium transition-colors hover:text-primary ${location === "/create" ? "text-primary" : "text-muted-foreground"}`}>
                Create Event
              </a>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary relative">
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h3 className="font-semibold text-sm">Notifications</h3>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-auto p-0 text-xs text-primary hover:text-primary/80"
                    onClick={markAllRead}
                  >
                    Mark all as read
                  </Button>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.map((n) => (
                    <DropdownMenuItem 
                      key={n.id} 
                      className={`p-4 cursor-pointer border-b border-border/50 last:border-0 flex flex-col items-start gap-1 transition-colors ${n.unread ? "bg-primary/5" : ""}`}
                    >
                      <p className="text-sm font-medium leading-none flex items-center gap-2">
                        {n.text}
                        {n.unread && <span className="w-1.5 h-1.5 bg-primary rounded-full" />}
                      </p>
                      <p className="text-xs text-muted-foreground">{n.subtext}</p>
                    </DropdownMenuItem>
                  ))}
                  {notifications.length === 0 && (
                    <div className="p-8 text-center text-sm text-muted-foreground">
                      No new notifications
                    </div>
                  )}
                </div>
                <div className="p-2 text-center border-t border-border">
                  <Link href="/activity">
                    <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground cursor-pointer">View all activity</Button>
                  </Link>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                   <div className="w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-medium text-sm">
                     V
                   </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <Link href="/profile">
                  <DropdownMenuItem className="cursor-pointer">Profile</DropdownMenuItem>
                </Link>
                <Link href="/settings">
                  <DropdownMenuItem className="cursor-pointer">Settings</DropdownMenuItem>
                </Link>
                <DropdownMenuItem>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/create">
              <Button className="hidden md:flex rounded-full px-6 shadow-md hover:shadow-lg transition-all" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                New Event
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 bg-muted/30">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© 2026 Evite Concept. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Help</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
