import {
  Plus,
  MessageSquare,
  X,
} from "lucide-react";

function ChatSidebar({
  isOpen,
  isDark,
  onClose,
  onNewChat,
}) {
  const chats = [
    "React Chat UI",
    "JavaScript Interview Questions",
    "LeetCode Problems",
    "MERN Stack Project",
    "Resume Discussion",
    "Tailwind CSS Help",
    "React Hooks",
  ];

  return (
    <div
      className={`shrink-0 h-screen overflow-hidden transition-all duration-300 ${
        isOpen ? "w-72" : "w-0"
      }`}
    >
      <aside
        className={`w-72 h-full flex flex-col border-r ${
          isDark
            ? "bg-gray-900 border-gray-700 text-white"
            : "bg-gray-50 border-gray-200 text-gray-900"
        }`}
      >
        <div
          className={`h-16 shrink-0 flex items-center justify-between px-4 border-b ${
            isDark
              ? "border-gray-700"
              : "border-gray-200"
          }`}
        >
          <h2 className="font-semibold">
            Chat History
          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-3">
          <button
            onClick={onNewChat}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium ${
              isDark
                ? "bg-gray-800 border-gray-700 hover:bg-gray-700"
                : "bg-white border-gray-300 hover:bg-gray-100"
            }`}
          >
            <Plus size={18} />

            New Chat
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-3">
          <p
            className={`text-xs font-medium px-2 py-2 ${
              isDark
                ? "text-gray-400"
                : "text-gray-500"
            }`}
          >
            Recent Chats
          </p>

          <div className="space-y-1">
            {chats.map((chat, index) => (
              <button
                key={index}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left text-sm ${
                  isDark
                    ? "text-gray-300 hover:bg-gray-800"
                    : "text-gray-700 hover:bg-gray-200"
                }`}
              >
                <MessageSquare
                  size={17}
                  className="shrink-0"
                />

                <span className="truncate">
                  {chat}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

export default ChatSidebar;