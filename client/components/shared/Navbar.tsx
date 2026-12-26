import { useAppStore } from "@/stores/app.store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Menu } from "lucide-react";
import { fallbackText } from "@/lib/utils";

const Navbar = () => {
  const { user, setSidebar } = useAppStore();
  if (!user) return;  
  return (
    <div className="h-15 border-b-[0.5px] shadow flex items-center justify-between px-5 py-2">
      <div className="flex items-center gap-2">
        <Menu
          className="cursor-pointer h-5 mr-2 ml-0 sm:-ml-10 transition-all duration-300 shrink-0"
          onClick={() => setSidebar(true)}
        />
        <Avatar>
          <AvatarImage src={user?.college.logo_url} />
          <AvatarFallback>{user?.college.name[0].toUpperCase()}</AvatarFallback>
        </Avatar>
        <h2 className="line-clamp-2 hidden sm:block">{user?.college.name}</h2>
        <h2 className="line-clamp-2 sm:hidden">{user?.college.short_name}</h2>
      </div>
      <div className="flex gap-2 items-center cursor-pointer">
        <Avatar>
          <AvatarImage src={user?.avatar || ""} />
          {/* <AvatarFallback>{user?.name[0].toUpperCase()}</AvatarFallback> */}
          <AvatarFallback>{fallbackText(user?.college.name)}</AvatarFallback>
        </Avatar>
        <div className="hidden sm:block">
          <p className="font-semibold text-sm">{user.name}</p>
          <p className="text-gray-700 text-xs -mt-1">{user.role}</p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
