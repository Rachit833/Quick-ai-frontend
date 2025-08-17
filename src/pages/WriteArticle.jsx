
import { Edit, Sparkles } from "lucide-react";
import React, { useState } from "react";
import axios from 'axios';
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const WriteArticle = () => {
  const articleLengthOptions = [
    { length: 800, text: "Short (500-800)" },
    { length: 1200, text: "Medium (800-1200)" },
    { length: 1600, text: "Long (1200+)" },
  ];

  const [selectedLength, setSelectedLength] = useState(articleLengthOptions[0]);
  const [topic, setTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!topic.trim()) {
      toast.error("Please enter a topic");
      return;
    }

    try {
      setIsLoading(true);
      const prompt = `Write an article about ${topic} in ${selectedLength.text}`;

      const { data } = await axios.post(
        '/api/ai/generate-article', 
        { prompt, length: selectedLength.length }, 
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );

      if (data.success) {
        setContent(data.content);
      } else {
        toast.error(data.message || "Failed to generate article");
      }
    } catch (error) {
      console.error("Error generating article:", error);
      toast.error(error.response?.data?.message || error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full p-4 md:p-6 flex flex-col md:flex-row gap-4 text-slate-700">
      {/* Configuration panel */}
      <form
        onSubmit={handleSubmit}
        className="w-full md:max-w-md p-4 bg-white rounded-lg border border-gray-200"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 text-[#4A7AFF]" />
          <h1 className="text-lg font-semibold">Article Configuration</h1>
        </div>
        
        <div className="mt-4">
          <label className="text-sm font-medium">Article Topic</label>
          <input
            onChange={(e) => setTopic(e.target.value)}
            value={topic}
            type="text"
            className="w-full p-2 px-3 mt-1 outline-none text-sm rounded-md border border-gray-300"
            placeholder="The future of artificial intelligence..."
            required
          />
        </div>

        <div className="mt-4">
          <label className="text-sm font-medium">Article Length</label>
          <div className="mt-2 flex gap-2 flex-wrap">
            {articleLengthOptions.map((option) => (
              <button
                type="button"
                onClick={() => setSelectedLength(option)}
                className={`text-xs px-3 py-1 border rounded-full transition-colors ${
                  selectedLength.text === option.text
                    ? "bg-blue-50 text-blue-700 border-blue-200"
                    : "text-gray-500 border-gray-300 hover:bg-gray-50"
                }`}
                key={option.text}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full flex justify-center items-center gap-2 mt-6
            bg-gradient-to-r from-[#226BFF] to-[#65ADFF] text-white px-4 py-2 text-sm 
            rounded-lg cursor-pointer disabled:opacity-70`}
        >
          {isLoading ? (
            <>
              <span className="w-3 h-3 my-1 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
              Generating...
            </>
          ) : (
            <>
              <Edit className="w-4" />
              Generate article
            </>
          )}
        </button>
      </form>

      {/* Results panel */}
      <div className="flex-1 p-4 bg-white rounded-lg border border-gray-200 min-h-[300px] flex flex-col">
        <div className="flex items-center gap-3">
          <Edit className="w-5 h-5 text-[#4A7AFF]" />
          <h1 className="text-lg font-semibold">Generated Article</h1>
        </div>
        
        <div className="mt-4 flex-1 overflow-y-auto">
          {content ? (
            <div className="prose prose-sm max-w-none">
              <p className="whitespace-pre-wrap reset-tw">
                <Markdown>{content}</Markdown>
                
                </p>
            </div>
          ) : (
            <div className="h-full flex flex-col justify-center items-center text-gray-400">
              <Edit className="w-8 h-8 mb-2" />
              <p className="text-sm text-center">
                {topic 
                  ? "Click 'Generate article' to create content" 
                  : "Enter a topic to get started"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WriteArticle;