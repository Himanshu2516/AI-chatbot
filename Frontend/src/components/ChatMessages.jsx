import Message from "./Message";

function ChatMessages({
  messages,
  isDark,
  isLoading,
}) {
  return (
    <div
      className={`flex-1 min-h-0 overflow-y-auto px-5 py-6 ${
        isDark ? "bg-gray-900" : "bg-white"
      }`}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((message) => (
          <Message
            key={message.id}
            sender={message.sender}
            text={message.text}
            isDark={isDark}
          />
        ))}

        {isLoading && (
          <div
            className={`flex justify-start ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            <div
              className={`px-4 py-3 rounded-2xl ${
                isDark
                  ? "bg-gray-800"
                  : "bg-gray-100"
              }`}
            >
              AI is thinking...
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatMessages;