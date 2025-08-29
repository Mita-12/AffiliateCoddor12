import { Home, Search, Code, FileCode2, User, LayoutTemplate, Smartphone, PenTool, PaintBucket } from 'lucide-react';
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const Buttombar = () => {
  const location = useLocation();
  const isLogin = false;
  const navigate = useNavigate();
  const unreadCount = 3; // Example unread notifications count

  const NavButton = ({ icon: Icon, label, onClick, active = false, showBadge = false }) => (
    <button 
      onClick={onClick}
      className={`relative flex flex-col items-center p-2 rounded-xl transition-all flex-1
                 ${active ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-100'}`}
    >
      <div className="relative">
        <Icon size={20} className="mb-1" />
        {showBadge && (
          <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center">
            {unreadCount}
          </Badge>
        )}
      </div>
      <span className="text-xs">{label}</span>
    </button>
  )

  return (
    <div className="fixed bottom-0 w-full bg-white border-t px-2 py-2 flex justify-between items-center md:hidden z-50 shadow-sm">
      {/* Home Button */}
      <NavButton 
        icon={Home} 
        label="Home" 
        onClick={() => navigate('/')} 
        active={location.pathname === '/'}
      />
      
      {/* Search Button */}
      <NavButton 
        icon={Search} 
        label="Search" 
        onClick={() => navigate('/search')}
        active={location.pathname === '/search'}
      />
      
      {/* Templates Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger className="focus:outline-none flex-1">
          <div className={`flex flex-col items-center p-2 rounded-xl transition-all
                          ${location.pathname.startsWith('/templates') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-100'}`}>
            <div className="relative">
              <LayoutTemplate size={20} className="mb-1" />
              {unreadCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <span className="text-xs">Templates</span>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          className="bg-white text-black w-56 shadow-lg rounded-xl border border-gray-200"
          align="center"
          side="top"
        >
          <DropdownMenuLabel className="font-medium text-gray-700 flex items-center px-4 py-2">
            <LayoutTemplate size={16} className="mr-2" />
            Template Categories
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-gray-100" />
          <DropdownMenuItem 
            onClick={() => navigate('/html')}
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
          >
            <Code size={16} className="mr-2 text-blue-500" />
            <div>
              <p className="font-medium">Code Templates</p>
              <p className="text-xs text-gray-500">HTML/CSS/JS</p>
            </div>
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => navigate('/uitemplate')}
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
          >
            <PenTool size={16} className="mr-2 text-purple-500" />
            <div>
              <p className="font-medium">UI/UX Templates</p>
              <p className="text-xs text-gray-500">Figma/Sketch</p>
            </div>
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => navigate('/mobileScript')}
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
          >
            <Smartphone size={16} className="mr-2 text-green-500" />
            <div>
              <p className="font-medium">Mobile Templates</p>
              <p className="text-xs text-gray-500">React Native/Flutter</p>
            </div>
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => navigate('/tools')}
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
          >
            <PaintBucket size={16} className="mr-2 text-orange-500" />
            <div>
              <p className="font-medium">Dev Tools</p>
              <p className="text-xs text-gray-500">Utilities</p>
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      
      {/* Domain Button */}
      <NavButton 
        icon={FileCode2} 
        label="Domains" 
        onClick={() => navigate('/domain')}
        active={location.pathname === '/domain'}
      />
      
      {/* Profile Button */}
      {isLogin ? (
        <div className="flex-1 flex justify-center">
          <button 
            onClick={() => navigate('/sellerProfile')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all
                      ${location.pathname === '/sellerProfile' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <div className="relative">
              <Avatar className="w-6 h-6">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              {unreadCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <span className="text-xs mt-1">Profile</span>
          </button>
        </div>
      ) : (
        <NavButton 
          icon={User} 
          label="Login" 
          onClick={() => navigate('/login')}
          active={location.pathname === '/login'}
        />
      )}
    </div>
  );
};

export default Buttombar;