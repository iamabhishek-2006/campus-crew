import { cn } from "cn";
import { X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { sidebarConfig } from "@/lib/sidebarConfig";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/stores/app.store";
import { IRole } from "@/app/types";

const Sidebar = () => {
  const { user, sidebar, setSidebar } = useAppStore();

  if (!user) return;
  return (
    <>
      {/* desktop  */}
      <div className="border-r-[0.5px] h-[calc(100vh-60px)] bg-white w-64 -ml-64 sm:ml-0 transition-all duration-300">
        <SidebarContent role={user?.role} />
      </div>

      {/* mobile */}
      <div
        className={`${sidebar ? "opacity-100 visible" : "opacity-0 invisible delay-150"} transition-all duration-300 sm:opacity-0 sm:invisible bg-black/80 fixed left-0 top-0 h-screen w-screen`}
        onClick={() => setSidebar(false)}
      >
        <div
          className={cn([
            "w-[min(70%,280px)] h-screen border-r-[0.5px] bg-white",
            sidebar ? "translate-x-0" : "-translate-x-100",
            "transition-all, duration-300",
          ])}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="border-b-[0.5px] h-15 p-2 flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <Avatar>
                <AvatarImage src={user?.college.logo_url} />
                <AvatarFallback>
                  {user?.college.name[0].toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <h2 className="line-clamp-2">{user?.college.short_name}</h2>
            </div>
            <X onClick={() => setSidebar(false)} className="cursor-pointer" />
          </div>
          <SidebarContent role={user?.role} />
        </div>
      </div>
    </>
  );
};

const SidebarContent = ({ role }: { role: IRole }) => {
  const pathname = usePathname();

  // console.log(role);
  const navigation = sidebarConfig[role];

  // console.log(navigation);

  return (
    <div className="p-2">
      <Accordion multiple defaultValue={navigation.map((n) => n.title)}>
        {navigation.map((nav) => (
          <AccordionItem key={`${role}_${nav.title}`} value={nav.title}>
            {nav.title !== "Main" && (
              <AccordionTrigger className={"text-md py-2 hover:no-underline"}>
                {nav.title}
              </AccordionTrigger>
            )}
            <AccordionContent className={"flex flex-col gap-1"}>
              {nav.items.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    href={item.href}
                    key={item.href}
                    className={cn([
                      "hover:bg-gray-800 hover:cursor-pointer hover:text-white! rounded-lg px-4 py-2 no-underline!",
                      pathname === item.href ? "bg-gray-900 text-white" : "",
                      "flex items-center gap-2",
                    ])}
                  >
                    <Icon className="h-5" /> {item.label}
                  </Link>
                );
              })}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default Sidebar;

// sticky left-0 top-15 bg-white
