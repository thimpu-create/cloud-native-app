import {
  Home,
  Image as PhotosIcon,
  Star,
  Clock,
  Trash2,
  UploadCloud,
  Settings,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Cloud photo storage menu items
const items = [
  {
    title: "Home",
    url: "/home",
    icon: Home,
  },
  {
    title: "All Photos",
    url: "/dashboard/gallery",
    icon: PhotosIcon,
  },
  {
    title: "Favorites",
    url: "/dashboard/favorites",
    icon: Star,
  },
  {
    title: "Recent Uploads",
    url: "/dashboard/recent",
    icon: Clock,
  },
  {
    title: "Trash",
    url: "/dashboard/trash",
    icon: Trash2,
  },
  {
    title: "Upload",
    url: "/dashboard/upload",
    icon: UploadCloud,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Photo Storage</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url} className="flex items-center gap-2">
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}