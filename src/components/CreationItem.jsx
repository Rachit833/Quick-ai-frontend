import React, { useState } from "react";
import Markdown from 'react-markdown';

const CreationItem = ({ item }) => {
  const [expanded, setExpanded] = useState(false);

  const handleClick = (e) => {
    // Prevent event propagation to parent elements if needed
    e.stopPropagation();
    setExpanded(prev => !prev);
  };

  return (
    <div 
      onClick={handleClick}
      className="p-1.5 max-w-5xl text-[10px] bg-white border border-gray-200 rounded-md cursor-pointer"
    >
      <div className="flex justify-between items-center gap-0.5">
        <div className="truncate max-w-[180px]">
          <h2 className="font-medium truncate">{item.prompt}</h2>
          <p className="text-gray-500 text-[8px] truncate">
            {item.type} - {new Date(item.created_at).toLocaleDateString()}
          </p>
        </div>
        <button 
          className="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-1 py-0.5 rounded-full text-[10px]"
          onClick={(e) => e.stopPropagation()} // Prevent button click from triggering parent
        >
          {item.type}
        </button>
      </div>
      {expanded && (
        <div>
          {item.type === 'image' ? (
            <div>
              <img src={item.content} alt="generated content" className="mt-3 w-full max-w-md"/>
            </div>
          ) : (
            <div className="mt-3 h-full overflow-y-auto text-sm text-slate-700">
              <div className="reset-tw">
                <Markdown>{item.content}</Markdown>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CreationItem;

// import React, { useState } from "react";
// import Markdown from 'react-markdown'
// const CreationItem = ({ item }) => {
//   const [expanded, setExpanded] = useState(false)
// return (
//     <div 
//        onClick={() => setExpanded(!expanded)} 
//       className="p-1.5 max-w-5xl text-[10px] bg-white border border-gray-200 rounded-md cursor-pointer"
//     >
//       <div className="flex justify-between items-center gap-0.5">
//         <div className="truncate max-w-[180px]">
//           <h2 className="font-medium truncate">{item.prompt}</h2>
//           <p className="text-gray-500 text-[8px] truncate">
//             {item.type} - {new Date(item.created_at).toLocaleDateString()}
//           </p>
//         </div>
//         <button className="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-1 py-0.5 rounded-full text-[10px]">
//           {item.type}
//         </button>
//       </div>
//       {expanded && (
//         <div>
//           {item.type === 'image' ? (
//             <div>
//               <img src={item.content} alt="generated content" className="mt-3 w-full max-w-md"/>
//             </div>
//           ) : (
//             <div className="mt-3 h-full overflow-y-auto text-sm text-slate-700">
//               <div className="reset-tw" >
//                 <Markdown> {item.content}</Markdown>
               
//                 </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };
// export default CreationItem;






// import React, { useState } from "react";

// const CreationItem = ({ item }) => {

//   const [expanded, setExapnded] = useState(false)
//   return (
//     <div onClick={()=> setExapnded(!expanded)} className="p-1.5 max-w-5xl text-[10px] bg-white border border-gray-200 rounded-md cursor-pointer">
//       <div className="flex justify-between items-center gap-0.5">
//         <div className="truncate max-w-[180px]">
//           <h2 className="font-medium truncate">{item.prompt}</h2>
//           <p className="text-gray-500 text-[8px] truncate">
//             {item.type} - {new Date(item.created_at).toLocaleDateString()}
//           </p>
//         </div>
//         <button className="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-1 py-0.5 rounded-full text-[10px]">
//           {item.type}
//         </button>
//       </div>
//       expanded &&  (
//         <div>
//           {item.type === 'image' ? (

//           <div>
//             <img src={item.content} alt="images" className="mt-3 w-full max-w-md"/>
//           </div>
  
//          ): (
//           <div className="mt-3 h-full overflow-y-scroll text-sm text-slate-700">
// <div>
//   {item.content}
// </div>
//           </div>
//          ) }
//         </div>

//       )
//     </div>
//   );
// };

// export default CreationItem;
// import React from "react";

// const CreationItem = ({ item }) => {
//   return (
//     <div className="p-1 max-w-5xl text-[9px] bg-white border border-gray-100 rounded-sm cursor-pointer">
//       <div className="flex justify-between items-center gap-0.5">
//         <div className="truncate max-w-[160px]">
//           <h2 className="font-medium truncate text-[9px]">{item.prompt}</h2>
//           <p className="text-gray-500 text-[7px] truncate">
//             {new Date(item.createdAt).toLocaleDateString('en-US', {
//               month: 'short',
//               day: 'numeric'
//             })}
//           </p>
//         </div>
//         <button 
//           className="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-1 py-0.5 rounded-full text-[8px] leading-none"
//           title={item.type} // Tooltip for hover
//         >
//           {item.type.length > 6 ? `${item.type.slice(0,4)}..` : item.type}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CreationItem;
// import React from "react";

// const CreationItem = ({ item }) => {
//   const =[]
//   // Safely format the date
//   const formatDate = (dateString) => {
//     try {
//       const date = new Date(dateString);
//       return isNaN(date.getTime()) 
//         ? 'New' 
//         : date.toLocaleDateString('en-US', { 
//             month: 'short', 
//             day: 'numeric' 
//           });
//     } catch {
//       return 'New';
//     }
//   };

//   return (
//     <div className="p-1.5 max-w-full text-xs bg-white border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50">
//       <div className="flex justify-between items-center gap-2">
//         <div className="min-w-0"> {/* Changed from truncate to min-w-0 for better flex behavior */}
//           <h2 className="font-medium text-sm truncate">{item.prompt}</h2>
//           <p className="text-gray-500 text-xs truncate">
//             {item.type} • {formatDate(item.created_at)}
//           </p>
//         </div>
//         <button 
//           className="flex-shrink-0 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-2 py-0.5 rounded-full text-xs"
//           title={item.type}
//         >
//           {item.type}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CreationItem;
// import React from "react";

// const CreationItem = ({ item }) => {
//   return (
//     <div className="p-1.5 max-w-5xl text-[10px] bg-white border border-gray-200 rounded-md cursor-pointer">
//       <div className="flex justify-between items-center gap-0.5">
//         <div className="truncate max-w-[180px]">
//           <h2 className="font-medium truncate">{item.prompt}</h2>
//           <p className="text-gray-500 text-[8px] truncate">
//             {item.type} - {new Date(item.createdAt).toLocaleDateString()}
//           </p>
//         </div>
//         <button className="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-1 py-0.5 rounded-full text-[10px]">
//           {item.type}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CreationItem; 