import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Calendar as CalendarIcon, MapPin, Type, Image as ImageIcon, Check, ArrowRight, Clock } from "lucide-react";

const STEPS = [
  { id: 1, title: "The Basics" },
  { id: 2, title: "Details" },
  { id: 3, title: "Preview" }
];

import { MOCK_EVENTS } from "@/lib/mock-data";

export default function CreateEvent() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    description: ""
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handlePublish = () => {
    // Add the new event to our mock data array (frontend only)
    const newEvent = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.title || "Untitled Event",
      description: formData.description || "No description",
      date: formData.date || new Date().toISOString().split('T')[0],
      time: formData.time || "12:00",
      location: formData.location || "TBD",
      host: "Varun",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop",
      status: "upcoming" as const,
      guests: []
    };
    
    MOCK_EVENTS.unshift(newEvent);
    
    setLocation("/");
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        {/* Progress */}
        <div className="mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-muted -z-10" />
            <div 
              className="absolute top-1/2 left-0 h-1 bg-primary -z-10 transition-all duration-500" 
              style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }} 
            />
            {STEPS.map((s) => (
              <div key={s.id} className="flex flex-col items-center gap-2 bg-background px-2">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${
                    step >= s.id 
                      ? "bg-primary border-primary text-primary-foreground" 
                      : "bg-background border-muted text-muted-foreground"
                  }`}
                >
                  {step > s.id ? <Check className="w-5 h-5" /> : s.id}
                </div>
                <span className={`text-xs font-medium uppercase tracking-wider ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-8 shadow-lg border-0 min-h-[400px]">
              {step === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2 text-center mb-8">
                    <h2 className="text-3xl font-serif font-bold">What are we celebrating?</h2>
                    <p className="text-muted-foreground">Let's start with a catchy title.</p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="title">Event Title</Label>
                    <div className="relative">
                      <Type className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input 
                        id="title" 
                        placeholder="e.g., Varun's 30th Birthday" 
                        className="pl-10 h-12 text-lg" 
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="date">Date</Label>
                      <div className="relative">
                        <CalendarIcon className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                        <Input 
                          id="date" 
                          type="date" 
                          className="pl-10 h-12"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Time</Label>
                      <Input 
                        id="time" 
                        type="time" 
                        className="h-12"
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2 text-center mb-8">
                    <h2 className="text-3xl font-serif font-bold">Where & Why?</h2>
                    <p className="text-muted-foreground">Give your guests the details.</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input 
                        id="location" 
                        placeholder="123 Party Lane, New York, NY" 
                        className="pl-10 h-12"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Tell your guests what to expect..." 
                      className="min-h-[150px] resize-none text-base p-4"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                     <Label>Cover Image</Label>
                     <div className="border-2 border-dashed border-muted rounded-lg h-32 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/30 transition-colors cursor-pointer group">
                        <ImageIcon className="w-8 h-8 mb-2 group-hover:text-primary transition-colors" />
                        <span className="group-hover:text-foreground transition-colors">Upload or choose an image</span>
                     </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8">
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl font-serif font-bold">Ready to Launch?</h2>
                    <p className="text-muted-foreground">This is how your guests will see it.</p>
                  </div>

                  <div className="max-w-md mx-auto transform hover:scale-[1.02] transition-transform duration-500">
                    <div className="bg-card rounded-2xl overflow-hidden shadow-xl border border-border">
                        <div className="h-40 bg-muted relative">
                           <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                              <ImageIcon className="w-12 h-12 text-primary/40" />
                           </div>
                           <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                              <h3 className="text-white font-serif font-bold text-xl shadow-sm">{formData.title || "Untitled Event"}</h3>
                           </div>
                        </div>
                        <div className="p-6 space-y-4">
                           <div className="flex gap-4 text-sm">
                              <div className="flex flex-col items-center bg-muted/30 p-2 rounded-lg min-w-[60px]">
                                 <span className="text-xs uppercase font-bold text-muted-foreground">OCT</span>
                                 <span className="text-xl font-bold">24</span>
                              </div>
                              <div className="space-y-1">
                                 <div className="flex items-center text-foreground font-medium">
                                    <Clock className="w-4 h-4 mr-2 text-primary" /> 
                                    {formData.time || "Time TBD"}
                                 </div>
                                 <div className="flex items-center text-muted-foreground">
                                    <MapPin className="w-4 h-4 mr-2 text-primary" /> 
                                    {formData.location || "Location TBD"}
                                 </div>
                              </div>
                           </div>
                           <div className="pt-4 border-t border-dashed border-border">
                              <p className="text-sm text-muted-foreground line-clamp-3 italic">
                                 "{formData.description || "Join us for a celebration..."}"
                              </p>
                           </div>
                        </div>
                        <div className="bg-primary/5 p-4 flex justify-center border-t border-primary/10">
                           <div className="text-sm font-medium text-primary">RSVP Requested</div>
                        </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Actions */}
        <div className="mt-8 flex justify-between items-center">
          <Button 
            variant="ghost" 
            onClick={prevStep} 
            disabled={step === 1}
            className="w-32"
          >
            Back
          </Button>
          
          <div className="flex gap-2">
             {step === 3 && (
                <Button variant="outline" onClick={() => setStep(2)}>
                   Edit Details
                </Button>
             )}
             
            {step < 3 ? (
               <Button 
               onClick={nextStep} 
               className="w-32 rounded-full"
               >
               Next <ArrowRight className="w-4 h-4 ml-2" />
               </Button>
            ) : (
               <Button 
               onClick={handlePublish} 
               className="w-40 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/30 transition-all"
               >
               Publish Event
               </Button>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
