import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, PhoneOff, MessageCircle, Check, Calendar } from "lucide-react";

type Stage = "ringing" | "missed" | "text1" | "reply1" | "text2" | "reply2" | "booked";

interface Message {
  id: number;
  type: "sent" | "received";
  text: string;
}

export function MissedCallAnimation() {
  const [stage, setStage] = useState<Stage>("ringing");
  const [messages, setMessages] = useState<Message[]>([]);

  const businessName = "Mike's Auto Shop";
  
  const conversationFlow: { stage: Stage; message?: Message; delay: number }[] = [
    { stage: "ringing", delay: 2500 },
    { stage: "missed", delay: 2000 },
    { 
      stage: "text1", 
      delay: 2500,
      message: {
        id: 1,
        type: "received",
        text: `Hey! Sorry we missed your call. ${businessName} is busy helping another customer right now, but I'm here to help! What can I assist you with today?`
      }
    },
    { 
      stage: "reply1", 
      delay: 2500,
      message: {
        id: 2,
        type: "sent",
        text: "Hi! I need to get my brakes checked. Do you have any availability this week?"
      }
    },
    { 
      stage: "text2", 
      delay: 2500,
      message: {
        id: 3,
        type: "received",
        text: "Absolutely! We have openings tomorrow at 10am or Thursday at 2pm. Which works better for you?"
      }
    },
    { 
      stage: "reply2", 
      delay: 2500,
      message: {
        id: 4,
        type: "sent",
        text: "Tomorrow at 10am works perfectly!"
      }
    },
    { 
      stage: "booked", 
      delay: 3000,
      message: {
        id: 5,
        type: "received",
        text: "You're all set! Appointment confirmed for tomorrow at 10am. We'll send you a reminder. See you then! 🎉"
      }
    },
  ];

  useEffect(() => {
    let currentIndex = 0;
    
    const runAnimation = () => {
      if (currentIndex >= conversationFlow.length) {
        // Reset animation after final delay
        setTimeout(() => {
          setStage("ringing");
          setMessages([]);
          currentIndex = 0;
          runAnimation();
        }, 4000);
        return;
      }

      const current = conversationFlow[currentIndex];
      
      setStage(current.stage);
      if (current.message) {
        setMessages(prev => [...prev, current.message!]);
      }

      currentIndex++;
      setTimeout(runAnimation, current.delay);
    };

    runAnimation();

    return () => {
      // Cleanup handled by component unmount
    };
  }, []);

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Phone Frame */}
      <div className="relative bg-foreground rounded-[3rem] p-3 shadow-2xl">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground rounded-b-2xl z-20" />
        
        {/* Screen */}
        <div className="bg-background rounded-[2.5rem] overflow-hidden relative">
          {/* Status Bar */}
          <div className="h-12 bg-muted/50 flex items-center justify-center text-xs text-muted-foreground pt-2">
            <span>9:41</span>
          </div>

          {/* Content Area */}
          <div className="h-[500px] relative">
            <AnimatePresence mode="wait">
              {/* Ringing State */}
              {stage === "ringing" && (
                <motion.div
                  key="ringing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-teal/20 to-background"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="w-24 h-24 bg-teal rounded-full flex items-center justify-center mb-6"
                  >
                    <Phone className="w-12 h-12 text-background" />
                  </motion.div>
                  <p className="text-lg font-medium">Incoming Call</p>
                  <p className="text-muted-foreground">(555) 867-5309</p>
                  <motion.p
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-sm text-teal mt-4"
                  >
                    Ringing...
                  </motion.p>
                </motion.div>
              )}

              {/* Missed Call State */}
              {stage === "missed" && (
                <motion.div
                  key="missed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0.5, rotate: 0 }}
                    animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
                    className="w-24 h-24 bg-destructive/20 rounded-full flex items-center justify-center mb-6"
                  >
                    <PhoneOff className="w-12 h-12 text-destructive" />
                  </motion.div>
                  <p className="text-lg font-medium text-destructive">Missed Call</p>
                  <p className="text-muted-foreground">(555) 867-5309</p>
                  <p className="text-sm text-muted-foreground mt-2">Just now</p>
                </motion.div>
              )}

              {/* Messages State */}
              {(stage === "text1" || stage === "reply1" || stage === "text2" || stage === "reply2" || stage === "booked") && (
                <motion.div
                  key="messages"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex flex-col"
                >
                  {/* Chat Header */}
                  <div className="bg-muted/30 border-b border-border p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{businessName}</p>
                      <p className="text-xs text-teal">AI Assistant</p>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    <AnimatePresence>
                      {messages.map((message) => (
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, y: 20, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ type: "spring", stiffness: 200 }}
                          className={`flex ${message.type === "sent" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                              message.type === "sent"
                                ? "bg-primary text-primary-foreground rounded-br-sm"
                                : "bg-muted text-foreground rounded-bl-sm"
                            }`}
                          >
                            <p className="text-sm leading-relaxed">{message.text}</p>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {/* Typing Indicator */}
                    {(stage === "text1" || stage === "text2" || stage === "booked") && messages.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex gap-1 px-4 py-3 bg-muted rounded-2xl rounded-bl-sm w-16"
                      >
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="w-2 h-2 bg-muted-foreground/50 rounded-full"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                          />
                        ))}
                      </motion.div>
                    )}
                  </div>

                  {/* Booked Confirmation */}
                  {stage === "booked" && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="p-4 border-t border-border bg-teal/10"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-teal rounded-full flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-background" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm text-teal">Appointment Booked!</p>
                          <p className="text-xs text-muted-foreground">Tomorrow at 10:00 AM</p>
                        </div>
                        <Check className="w-5 h-5 text-teal" />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Home Indicator */}
          <div className="h-8 flex items-center justify-center">
            <div className="w-32 h-1 bg-muted rounded-full" />
          </div>
        </div>
      </div>

      {/* Stage indicator dots */}
      <div className="flex justify-center gap-2 mt-6">
        {["ringing", "missed", "text1", "reply1", "text2", "reply2", "booked"].map((s, i) => (
          <motion.div
            key={s}
            className={`w-2 h-2 rounded-full transition-colors ${
              conversationFlow.findIndex(f => f.stage === stage) >= i ? "bg-primary" : "bg-muted"
            }`}
            animate={{ scale: stage === s ? 1.3 : 1 }}
          />
        ))}
      </div>
    </div>
  );
}