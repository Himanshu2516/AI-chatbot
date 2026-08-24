import { useState } from "react";
import ChatSidebar from "./ChatSidebar";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

function ChatBox() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isDark, setIsDark] = useState(false);

  const [messages, setMessages] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const [threadId] = useState(() => {
    const savedThreadId = localStorage.getItem("threadId");

    if (savedThreadId) {
      return savedThreadId;
    }

    const newThreadId = crypto.randomUUID();

    localStorage.setItem("threadId", newThreadId);

    return newThreadId;
  });

  async function sendMessage(message) {
    if (!message.trim()) return;

    const userMessage = {
      id: crypto.randomUUID(),
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    setIsLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3001/chat",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            message,
            threadId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      const botMessage = {
        id: crypto.randomUUID(),
        sender: "bot",
        text: data.message,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          sender: "bot",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function createNewChat() {
    setMessages([]);
  }

  return (
    <div
      className={`h-screen w-full flex overflow-hidden ${
        isDark
          ? "bg-gray-900 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      <ChatSidebar
        isOpen={isSidebarOpen}
        isDark={isDark}
        onClose={() => setIsSidebarOpen(false)}
        onNewChat={createNewChat}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <ChatHeader
          onMenuClick={() => setIsSidebarOpen(true)}
          isDark={isDark}
          onThemeToggle={() => setIsDark((prev) => !prev)}
        />

        <ChatMessages
          messages={messages}
          isDark={isDark}
          isLoading={isLoading}
        />

        <ChatInput
          isDark={isDark}
          onSend={sendMessage}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

export default ChatBox;