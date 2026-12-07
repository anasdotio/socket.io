import { useEffect, useState } from "react";
import socket from "./socket";
import { toast } from "./components/ui/toast";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { Card, CardHeader } from "./components/ui/card";

const App = () => {
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<string[]>([]);

  const handleSendMessage = () => {
    if (message.trim() === "") return;

    socket.emit("send-chat-message", message);
    setMessage("");
  };

  useEffect(() => {
    const handleWelcome = (data: { message: string }) => {
      toast.add({
        title: "Welcome",
        description: data.message,
      });
    };

    socket.on("welcome", handleWelcome);
    return () => {
      socket.off("welcome", handleWelcome);
    };
  }, []);

  useEffect(() => {
    const handleChatMessage = (data: { message: string }) => {
      toast.add({
        title: "New Message",
        description: data.message,
      });

      setMessages((prevMessages) => [...prevMessages, data.message]);
    };

    socket.on("chat-message", handleChatMessage);
    return () => {
      socket.off("chat-message", handleChatMessage);
    };
  }, []);

  return (
    <div className="min-h-screen relative container mx-auto p-4">
      <Card className="h-[calc(100vh-8rem)] overflow-y-auto">
        <CardHeader className="sticky top-0 bg-white z-10 p-4 border-b">
          <h1 className="text-2xl font-bold">WebSocket Chat</h1>
        </CardHeader>
        <div className="p-4 space-y-2">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex w-full ${index % 2 === 0 ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`w-fit max-w-md break-words rounded-lg p-2 ${
                  index % 2 === 0 ? "bg-gray-100" : "bg-gray-200"
                }`}
              >
                {msg}
              </div>
            </div>
          ))}
        </div>
      </Card>
      <div className="absolute bottom-0 left-0 w-full p-4 flex items-center gap-2">
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 h-10"
        />
        <Button onClick={handleSendMessage} className="h-10">
          Send
        </Button>
      </div>
    </div>
  );
};

export default App;
