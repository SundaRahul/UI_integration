import React, { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import ImageSlideshow from "./components/ImageSlideshow";
import TodoList from "./components/TodoList";

export default function App() {
  const [activeTab, setActiveTab] = useState("feedback");

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h1 className="text-3xl font-bold text-center">shadcn/ui Practice Apps</h1>

      <div className="flex justify-center gap-4">
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "feedback" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("feedback")}
        >
          Feedback
        </button>
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "slideshow" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("slideshow")}
        >
          Slideshow
        </button>
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "todo" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("todo")}
        >
          Todo List
        </button>
      </div>

      {activeTab === "feedback" && <FeedbackForm />}
      {activeTab === "slideshow" && <ImageSlideshow />}
      {activeTab === "todo" && <TodoList />}
    </div>
  );
}
