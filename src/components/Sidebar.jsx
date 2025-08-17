import { Protect, useClerk, useUser } from "@clerk/clerk-react";
import {
  Eraser,
  FileText,
  Hash,
  House,
  Image,
  LogOut,
  Scissors,
  SquarePen,
  Users,
} from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/ai", label: "Dashboard", Icon: House },
  { to: "/ai/write-article", label: "Write Article", Icon: SquarePen },
  { to: "/ai/blog-titles", label: "Blog Titles", Icon: Hash },
  { to: "/ai/generate-images", label: "Generate Images", Icon: Image },
  { to: "/ai/remove-background", label: "Remove Background", Icon: Eraser },
  { to: "/ai/remove-object", label: "Remove Object", Icon: Scissors },
  { to: "/ai/review-resume", label: "Review Resume", Icon: FileText },
  { to: "/ai/community", label: "Community", Icon: Users },
];

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  return (
    <div
      className={`
        w-42 bg-white border-r border-gray-150 flex flex-col
        justify-between h-full
        fixed sm:relative
        ${sidebar ? "left-0" : "-left-full sm:left-0"}
        transition-all duration-300 ease-in-out
        z-20
      `}
    >
      
      <div className="overflow-y-auto flex-1 w-full px-1 py-2">
        <div className="flex flex-col items-center mb-3">
          {user?.imageUrl ? (
            <img
              src={user.imageUrl}
              alt="user"
              className="w-5 h-5 rounded-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-sm">
              {user?.fullName?.charAt(0) || "U"}
            </div>
          )}
          <h1 className="mt-1 text-xs font-medium text-center line-clamp-1">
            {user?.fullName || "User"}
          </h1>
        </div>

        <div className="space-y-1 px-1">
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/ai"}
              onClick={() => setSidebar(false)}
              className={({ isActive }) => `
                px-1.5 py-1 flex items-center gap-1 rounded text-xs
                ${
                  isActive
                    ? "bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white"
                    : "hover:bg-gray-100"
                }
              `}
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-3 h-3 ${
                      isActive ? "text-white" : "text-gray-600"
                    }`}
                  />
                  <span className="line-clamp-1">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom section - User profile */}
      <div className="w-full border-t border-gray-200 p-2">
        <div className="flex items-center justify-between px-1.5 py-1">
          <div 
            onClick={openUserProfile} 
            className="flex gap-2 items-center cursor-pointer flex-1"
          >
            {user?.imageUrl ? (
              <img 
                src={user.imageUrl} 
                className="w-5 h-5 rounded-full object-cover mb-9" 
                alt="Profile" 
              />
            ) : (
              <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-sm">
                {user?.fullName?.charAt(0) || "U"}
              </div>
            )}
            <div className="overflow-hidden">
              <h1 className="text-xs font-medium line-clamp-1 mb-5">
                {user?.fullName || "User"}
              </h1>
              <p className="text-[10px] text-gray-500 line-clamp-1">
                <Protect plan="premium" fallback="Free">
                  Premium
                </Protect>
                Plan
              </p>
            </div>
          </div>
          <LogOut
            onClick={signOut}
            className="w-3.5 h-3.5 text-gray-800 hover:text-gray-1000 transition cursor-pointer flex-shrink-0 mb-7"
          />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;