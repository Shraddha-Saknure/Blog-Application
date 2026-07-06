import { useState } from "react";
import "../styles/AIChat.css";

function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm your AI assistant. How can I help with your blog?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Knowledge base for Q&A
  const getAnswer = (userInput) => {
    const question = userInput.toLowerCase();

    // Blog creation and management
    if (question.includes("how to create") || question.includes("create post") || question.includes("create new")) {
      return "To create a new post, click on the '+ Create Post' button in the top right. Fill in the title, content, and author name, then click 'Save Post'.";
    }

    if (question.includes("how to edit") || question.includes("edit post")) {
      return "To edit a post, click the ✏️ Edit button on any post in the list. Make your changes and click 'Update Post' to save.";
    }

    if (question.includes("how to delete") || question.includes("delete post")) {
      return "To delete a post, click the 🗑️ Delete button on any post in the list. The post will be removed immediately.";
    }

    if (question.includes("view post") || question.includes("see posts") || question.includes("latest posts")) {
      return "All your posts are displayed on the home page under 'Latest posts'. Each post shows the title, content, author, and action buttons to edit or delete.";
    }

    // Technical questions
    if (question.includes("technology") || question.includes("tech stack") || question.includes("built with")) {
      return "This blog application is built with React.js for the frontend, Spring Boot for the backend, and MySQL for the database. The frontend uses Vite for fast development.";
    }

    if (question.includes("backend") || question.includes("api")) {
      return "The backend is powered by Spring Boot, running on port 8082. It handles all blog post operations through RESTful APIs connected to a MySQL database.";
    }

    if (question.includes("database") || question.includes("mysql")) {
      return "The application uses MySQL database to store all blog posts. Each post includes title, content, author, and timestamp information.";
    }

    // Feature questions
    if (question.includes("feature") || question.includes("can i")) {
      return "You can create, read, edit, and delete blog posts. Posts are stored in the database and persist across sessions. Plus, I'm here to help answer your questions!";
    }

    if (question.includes("search") || question.includes("find post")) {
      return "Currently, you can view all posts on the home page. You can scroll through the list to find the post you're looking for.";
    }

    // Help and navigation
    if (question.includes("help") || question.includes("what can you do")) {
      return "I can help you with: creating posts, editing posts, deleting posts, viewing posts, technical information, and general questions about the blog application. Just ask!";
    }

    if (question.includes("home") || question.includes("dashboard")) {
      return "The home page shows a welcome dashboard with the latest posts. You can click '+ Create Post' to add a new post, or manage existing posts here.";
    }

    // General questions
    if (question.includes("author") || question.includes("creator")) {
      return "This blog application was created to streamline blog post management with a modern interface and responsive design.";
    }

    if (question.includes("mobile") || question.includes("responsive")) {
      return "Yes! The application is fully responsive and works perfectly on desktop, tablet, and mobile devices. The chatbot also adapts to smaller screens.";
    }

    // Default response
    return "Great question! I can help you with blog management, technical details, or how to use the app. Could you ask more specifically about creating, editing, or viewing posts?";
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: "user"
    };
    setMessages([...messages, userMessage]);
    setInput("");

    // Generate bot response
    setTimeout(() => {
      const answer = getAnswer(input);
      const botMessage = {
        id: messages.length + 2,
        text: answer,
        sender: "bot"
      };
      setMessages(prev => [...prev, botMessage]);
    }, 300);
  };

  const handleEditStart = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const handleEditSave = (id) => {
    setMessages(messages.map(msg => 
      msg.id === id ? { ...msg, text: editText } : msg
    ));
    setEditingId(null);
    setEditText("");
  };

  const handleDeleteMessage = (id) => {
    // Find the deleted message
    const deletedMsg = messages.find(msg => msg.id === id);
    
    // If it's a user message, also delete the next bot response
    if (deletedMsg.sender === "user") {
      const deletedIndex = messages.findIndex(msg => msg.id === id);
      const nextMsg = messages[deletedIndex + 1];
      
      // Delete both user message and bot response (if it exists and is next)
      if (nextMsg && nextMsg.sender === "bot") {
        setMessages(messages.filter(msg => msg.id !== id && msg.id !== nextMsg.id));
      } else {
        setMessages(messages.filter(msg => msg.id !== id));
      }
    } else {
      setMessages(messages.filter(msg => msg.id !== id));
    }
  };

  const handleClearChat = () => {
    // Keep only the initial greeting message
    setMessages([
      { id: 1, text: "Hi! I'm your AI assistant. How can I help with your blog?", sender: "bot" }
    ]);
  };

  return (
    <div className="ai-chat-container">
      {/* Chat Button */}
      <button
        className="chat-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        title="AI Assistant"
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>AI Assistant</h3>
            <div className="header-actions">
              <button
                className="clear-btn"
                onClick={handleClearChat}
                title="Clear chat history"
              >
                🔄
              </button>
              <button
                className="close-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`message message-${msg.sender}`}>
                {editingId === msg.id ? (
                  <div className="message-edit-mode">
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="edit-textarea"
                    />
                    <div className="edit-actions">
                      <button 
                        className="btn-save"
                        onClick={() => handleEditSave(msg.id)}
                      >
                        Save
                      </button>
                      <button 
                        className="btn-cancel"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p>{msg.text}</p>
                    {msg.sender === "user" && (
                      <div className="message-actions">
                        <button
                          className="action-btn edit-btn"
                          onClick={() => handleEditStart(msg.id, msg.text)}
                          title="Edit message"
                        >
                          ✏️
                        </button>
                        <button
                          className="action-btn delete-btn"
                          onClick={() => handleDeleteMessage(msg.id)}
                          title="Delete message and response"
                        >
                          🗑️
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>

          <form className="chat-input-form" onSubmit={handleSendMessage}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="chat-input"
            />
            <button type="submit" className="send-btn">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default AIChat;
