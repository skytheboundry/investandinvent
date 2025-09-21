'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  Briefcase,
  Search,
  MessageSquare,
  Sparkles,
  LogOut,
  Settings,
} from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  useSidebar,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/profile', label: 'My Profile', icon: User },
  { href: '/dashboard/investors', label: 'Find Investors', icon: Search },
  { href: '/dashboard/projects', label: 'Find Projects', icon: Briefcase },
  { href: '/dashboard/matches', label: 'AI Matches', icon: Sparkles },
  { href: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
];

export function SidebarNav() {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');
  const { setOpenMobile, isMobile } = useSidebar();

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };


  return (
    <>
      <SidebarHeader className="p-4">
        <Logo />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} passHref onClick={handleLinkClick}>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="flex flex-col gap-2 p-2">
        <SidebarSeparator />
        <div className="flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-sidebar-accent">
           {userAvatar && (
            <Avatar className="h-10 w-10">
              <AvatarImage src={userAvatar.imageUrl} alt="User" data-ai-hint={userAvatar.imageHint} />
              <AvatarFallback>DU</AvatarFallback>
            </Avatar>
           )}
            <div className="flex flex-col overflow-hidden">
              <span className="truncate font-semibold text-sm">Demo User</span>
              <span className="truncate text-xs text-sidebar-foreground/70">user@invest.com</span>
            </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
             <SidebarMenuButton tooltip="Settings" onClick={handleLinkClick}>
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/" passHref onClick={handleLinkClick}>
                <SidebarMenuButton tooltip="Logout">
                <LogOut />
                <span>Logout</span>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
