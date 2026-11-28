import { BrowserRouter, Navigate, Route, Routes } from 'react-router';

import AppLayout from '@/components/layout/AppLayout';

import ServerManagement from '@/pages/ServerManagement/ServerManagement';
import ScheduleSettings from '@/pages/ScheduleSettings/ScheduleSettings';
import ExecutionHistory from '@/pages/ExecutionHistory/ExecutionHistory';
import AuditLogs from '@/pages/AuditLogs/AuditLogs';
import Dashboard from '@/pages/Dashboard/Dashboard';
import NotFound from '@/pages/NotFound/NotFound';

function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/servers" element={<ServerManagement />} />
                    <Route path="/schedules" element={<ScheduleSettings />} />
                    <Route path="/history" element={<ExecutionHistory />} />
                    <Route path="/audit-logs" element={<AuditLogs />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;