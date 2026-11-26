
import { NavLink, useLocation } from 'react-router';

import {
  LayoutDashboard,
  Server,
  CalendarClock,
  History,
  ShieldCheck,
  Activity,
} from 'lucide-react';

import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const menus = [
  {
    title: '대시보드',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    title: '서버 관리',
    path: '/servers',
    icon: Server,
  },
  {
    title: '스케줄 설정',
    path: '/schedules',
    icon: CalendarClock,
  },
  {
    title: '실행 이력',
    path: '/history',
    icon: History,
  },
  {
    title: '감사 로그',
    path: '/audit-logs',
    icon: ShieldCheck,
  },
];

// 메뉴 컴포넌트
function SidebarNavigation() {
  const { pathname } = useLocation();
  const { state, isMobile } = useSidebar();

  const isCollapsed = state === 'collapsed' && !isMobile;

  return (
    <TooltipProvider>
      <SidebarMenu>
        {menus.map((menu) => {
          const Icon = menu.icon;

          const isActive =
            pathname === menu.path ||
            (menu.path !== '/' &&
              pathname.startsWith(`${menu.path}/`));

          return (
            <SidebarMenuItem key={menu.path}>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <SidebarMenuButton
                      render={
                        <NavLink
                          to={menu.path}
                          end={menu.path === '/'}
                        />
                      }
                      isActive={isActive}
                      className="h-11"
                    />
                  }
                >
                  <Icon
                    className="!size-5 shrink-0"
                    strokeWidth={1.8}
                  />
                  <span>{menu.title}</span>
                </TooltipTrigger>

                {isCollapsed && (
                  <TooltipContent
                    side="right"
                    sideOffset={10}
                    className="z-[100]"
                  >
                    {menu.title}
                  </TooltipContent>
                )}
              </Tooltip>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </TooltipProvider>
  );
}

function Sidebar() {
  return (
    <ShadcnSidebar collapsible="icon">

      {/* Header */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Activity className="size-4" />
              </div>

              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">
                  Scheduler
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  Monitoring System
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            WORKSPACE
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarNavigation />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="h-11">
              <Activity className="!size-5 shrink-0" />
              <span>Scheduler Monitor v1.0.0</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </ShadcnSidebar>
  );
}

export default Sidebar;
