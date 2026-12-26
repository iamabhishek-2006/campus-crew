import { IRole } from "@/app/types";
import { Building, Calendar, Files, GraduationCap, Layout, LucideIcon, Newspaper, NotebookPen, Save, Settings, User, UserRound, Users} from "lucide-react";

const mainRoutes = {
  title: "Main",
  items: [{ label: "Dashboard", href: "/dashboard", icon: Layout }],
};

const personalRoutes = {
  title: "Personal",
  items: [
    { label: "Saved Posts", href: "/dashboard/saved", icon: Save },
    { label: "My Profile", href: "/dashboard/profile", icon: User },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
  ],
};

const basicCampusRoutes = {
  title: "Campus",
  items: [
    { label: "Feed", href: "/dashboard/feed", icon: Newspaper },
    { label: "Clubs", href: "/dashboard/clubs", icon: UserRound },
    { label: "Events", href: "/dashboard/events", icon: Calendar },
  ],
};

export const sidebarConfig = {
  Owner: [
    mainRoutes,
    basicCampusRoutes,
    {
      title: "Management",
      items: [
        { label: "Students", href: "/dashboard/students", icon: Users },
        {
          label: "Teachers",  href: "/dashboard/teachers", icon: GraduationCap},
   
        { label: "Courses", href: "/dashboard/courses", icon: GraduationCap },
        {
          label: "Deparatments", href: "/dashboard/departments", icon: Building,
        },
        { label: "College Profile", href: "/dashboard/college/profile", icon: Building,
        },
        {  label: "College Settings",  href: "/dashboard/college/settings",  icon: Settings,
        },
      ],
    },
    personalRoutes,
  ],

  Teacher: [
    mainRoutes,
    // {
    //   title: "Campus",
    //   items: [...basicCampusRoutes.items],
    // },
    basicCampusRoutes,
    {
      title: "Teaching",
      items: [
        {
          label: "Assignments",
          href: "/dashboard/assignments",
          icon: NotebookPen,
        },
        { label: "Submissions", href: "/dashboard/submissions", icon: Files },
      ],
    },
    personalRoutes,
  ],

  Student: [
    mainRoutes,
    // {
    //   title: "Campus",
    //   items: [...basicCampusRoutes.items],
    // },
    basicCampusRoutes,
    {
      title: "Learning",
      items: [
        {
          label: "My Assignments",
          href: "/dashboard/assignments",
          icon: NotebookPen,
        },
        {
          label: "My Submissions",
          href: "/dashboard/my-submissions",
          icon: Files,
        },
      ],
    },
    personalRoutes,
  ],
} satisfies Record<
  IRole,
  {
    title: string;
    items: {
      label: string;
      href: string;
      icon: LucideIcon;
    }[];
  }[]
>;
