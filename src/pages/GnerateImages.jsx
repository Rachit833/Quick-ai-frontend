
// import { Image, Sparkles } from "lucide-react";
// import React, { useState } from "react";
// import axios from 'axios'
// import { useAuth } from "@clerk/clerk-react";
// import toast from "react-hot-toast";
// axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

// const GenerateImages = () => {
//   const imageStyles = [
//     "Realistic",
//     "Ghibli",
//     "Anime",
//     "Cartoon",
//     "Fantasy",
//     "3D",
//     "Portrait",
//     "Watercolor"
//   ];

//   const [selectedStyle, setSelectedStyle] = useState("Realistic");
//   const [input, setInput] = useState("");
//   const [publish, setpublic] = useState(false);
//    const [loading, setLoading] = useState(false);
//   const [content, setContent] = useState("");
//   const { getToken } = useAuth();

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();
//     try {
//       setLoading(true)
//       const prompt = `Generate an image of ${input} in the style ${selectedStyle}`

//        const {data} = await axios.post('/api/ai/generate-image', {prompt, publish}, 
//           {headers: {Authorization: `Bearer ${await getToken()}`}})

//           if (data.success) {
//             setContent(data.content)
//           }else{
//             toast.error(data.message)
//           }
//     } catch (error) {
//       toast.error(error.message)
//     }
    
//     setLoading(false)
//   }

//   return (
//     <div className="h-full p-4 flex flex-col md:flex-row gap-4 text-slate-700">
//       {/* Configuration panel */}
//       <form
//         onSubmit={onSubmitHandler}
//         className="w-full md:max-w-md p-4 bg-white rounded-lg border border-gray-200"
//       >
//         <div className="flex items-center gap-2 mb-4">
//           <Sparkles className="w-5 text-[#00AD25]" />
//           <h1 className="text-lg font-semibold">AI Image Generator</h1>
//         </div>
        
//         <div className="mb-4">
//           <label className="block text-sm font-medium mb-1">Image Description</label>
//           <textarea
//             onChange={(e) => setInput(e.target.value)}
//             value={input}
//             rows={3}
//             className="w-full p-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-green-500 focus:border-green-500 outline-none"
//             placeholder="e.g. A sunset over mountains with cherry blossoms..."
//             required
//           />
//         </div>

//         <div className="mb-4">
//           <label className="block text-sm font-medium mb-2">Style</label>
//           <div className="flex flex-wrap gap-2">
//             {imageStyles.map((style) => (
//               <button
//                 type="button"
//                 onClick={() => setSelectedStyle(style)}
//                 className={`text-xs px-3 py-1 border rounded-full transition-colors ${
//                   selectedStyle === style
//                     ? "bg-green-50 text-green-700 border-green-200"
//                     : "text-gray-500 border-gray-300 hover:bg-gray-50"
//                 }`}
//                 key={style}
//               >
//                 {style}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="flex items-center gap-3 mb-6">
//           <label className="relative inline-flex items-center cursor-pointer">
//             <input
//               type="checkbox"
//               onChange={(e) => setIsPublic(e.target.checked)}
//               checked={isPublic}
//               className="sr-only peer"
//             />
//             <div className="w-9 h-5 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition"></div>
//             <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4"></span>
//           </label>
//           <span className="text-sm">Make public</span>
//         </div>

//         <button disabled = {loading}
//           type="submit"
          
//           className={`w-full flex justify-center items-center gap-2 
//             bg-gradient-to-r from-[#00AD25] to-[#00AD80] text-white px-4 py-2 text-sm 
//             rounded-lg cursor-pointer disabled:opacity-70 transition-all`}
//         >
//           {
//             loading ? <span className="w-3 h-3 my-1 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
//             : <Image className="w-4"/>
//           }
         
//         </button>
//       </form>

//       {/* Results panel */}
//       <div className="flex-1 p-4 bg-white rounded-lg border border-gray-200 min-h-[400px]">
//         <div className="flex items-center gap-2 mb-4">
//           <Image className="w-5 text-[#00AD25]" />
//           <h1 className="text-lg font-semibold">Generated Image</h1>
//         </div>

//         <div className="h-[calc(100%-40px)] flex justify-center items-center">
//           {generatedImage ? (
//             <div className="w-full h-full flex flex-col">
//               <img 
//                 src={generatedImage} 
//                 alt={input} 
//                 className="w-full h-full object-contain rounded-md"
//               />
//               {
//                 !content ? (
                  
//                 )
//               }
//               <div className="mt-2 text-xs text-gray-500 text-center">
//                 {input} ({selectedStyle} style)
//               </div>
//             </div>
//           ) : (
//             <div className="text-center text-gray-400">
//               <Image className="w-8 h-8 mx-auto mb-2" />
//               <p className="text-sm">
//                 {input 
//                   ? "Click 'Generate Image' to create" 
//                   : "Describe your image to get started"}
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GenerateImages;
import { Image, Sparkles } from "lucide-react";
import React, { useState } from "react";
import axios from 'axios';
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const GenerateImages = () => {
  const imageStyles = [
    "Realistic",
    "Ghibli",
    "Anime",
    "Cartoon",
    "Fantasy",
    "3D",
    "Portrait",
    "Watercolor"
  ];

  const [selectedStyle, setSelectedStyle] = useState(imageStyles[0]);
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const { getToken } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!description.trim()) {
      toast.error("Please enter an image description");
      return;
    }

    try {
      setIsLoading(true);
      const prompt = `Generate a high-quality ${selectedStyle} style image of: ${description}`;

      const { data } = await axios.post(
        '/api/ai/generate-image', 
        { prompt, publish: isPublic },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );

      if (data.success) {
        setGeneratedImage(data.imageUrl || data.content);
        toast.success("Image generated successfully!");
      } else {
        toast.error(data.message || "Failed to generate image");
      }
    } catch (error) {
      console.error("Image generation error:", error);
      toast.error(error.response?.data?.message || error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full p-4 flex flex-col md:flex-row gap-4 text-slate-700">
      {/* Configuration panel */}
      <form
        onSubmit={handleSubmit}
        className="w-full md:max-w-md p-4 bg-white rounded-lg border border-gray-200"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 text-[#00AD25]" />
          <h1 className="text-lg font-semibold">AI Image Generator</h1>
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Image Description</label>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            rows={3}
            className="w-full p-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-green-500 focus:border-green-500 outline-none"
            placeholder="e.g. A sunset over mountains with cherry blossoms..."
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Style</label>
          <div className="flex flex-wrap gap-2">
            {imageStyles.map((style) => (
              <button
                type="button"
                onClick={() => setSelectedStyle(style)}
                className={`text-xs px-3 py-1 border rounded-full transition-colors ${
                  selectedStyle === style
                    ? "bg-green-50 text-green-700 border-green-200"
                    : "text-gray-500 border-gray-300 hover:bg-gray-50"
                }`}
                key={style}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              onChange={(e) => setIsPublic(e.target.checked)}
              checked={isPublic}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition"></div>
            <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4"></span>
          </label>
          <span className="text-sm">Make public</span>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full flex justify-center items-center gap-2 
            bg-gradient-to-r from-[#00AD25] to-[#00AD80] text-white px-4 py-2 text-sm 
            rounded-lg cursor-pointer disabled:opacity-70 transition-all`}
        >
          {isLoading ? (
            <span className="w-3 h-3 my-1 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
          ) : (
            <>
              <Image className="w-4" />
              Generate Image
            </>
          )}
        </button>
      </form>

      {/* Results panel */}
      <div className="flex-1 p-4 bg-white rounded-lg border border-gray-200 min-h-[400px] flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <Image className="w-5 text-[#00AD25]" />
          <h1 className="text-lg font-semibold">Generated Image</h1>
        </div>

        <div className="flex-1 flex justify-center items-center">
          {generatedImage ? (
            <div className="w-full h-full flex flex-col items-center">
              <img 
                src={generatedImage} 
                alt={description} 
                className="max-w-full max-h-[70vh] object-contain rounded-md"
              />
              <div className="mt-2 text-xs text-gray-500 text-center max-w-md">
                "{description}" ({selectedStyle} style)
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400">
              <Image className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">
                {description 
                  ? "Click 'Generate Image' to create" 
                  : "Describe your image to get started"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GenerateImages;