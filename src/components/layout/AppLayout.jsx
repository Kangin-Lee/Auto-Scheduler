import { Outlet } from 'react-router';

import Sidebar from './Sidebar';
import Header from './Header';
import ScheduleRunningAlert from './ScheduleRunningAlert';

import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';

import { ScheduleExecutionProvider } from '@/contexts/ScheduleExecutionContext';

function AppLayout() {
  return (
    <ScheduleExecutionProvider>
      <SidebarProvider defaultOpen={true}>
        <Sidebar />

        <SidebarInset className="min-w-0">
          <Header />

          <ScheduleRunningAlert />

          <main className="flex-1 bg-muted/30 p-6 md:p-8">
            <Outlet />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </ScheduleExecutionProvider>
  );
}

export default AppLayout;