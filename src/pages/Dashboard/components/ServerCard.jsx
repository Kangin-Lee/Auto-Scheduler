
import { useState } from 'react';

import {
    Server,
    CheckCircle2,
    AlertTriangle,
    Clock,
    EllipsisVertical,
    Play,
    FileText,
    Terminal,
    CalendarClock,
    Monitor,
    Activity,
} from 'lucide-react';

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';


// 서버 상태 설정
const statusConfig = {
    completed: {
        label: '완료',
        icon: CheckCircle2,
        badgeClass:
            'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        border: 'border-green-500',
    },
    running: {
        label: '실행 중',
        icon: Clock,
        badgeClass:
            'border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400',
        border: 'server-card-running',
    },
    pending: {
        label: '실행 전',
        icon: Clock,
        badgeClass:
            'border-slate-500/30 bg-slate-500/10 text-slate-600 dark:text-slate-400',
        border: 'border-border',
    },
    error: {
        label: '오류',
        icon: AlertTriangle,
        badgeClass:
            'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400',
        border: 'border-destructive',
    },
};


function ServerCard({ server }) {
    const [dialogType, setDialogType] = useState(null);
    const [isForceAlertOpen, setIsForceAlertOpen] = useState(false);

    const status = statusConfig[server.status];
    const StatusIcon = status.icon;

    // Syslog 샘플 데이터
    const syslogList = [
        {
            time: '21:30:01',
            level: 'INFO',
            message: 'Scheduler service started.',
        },
        {
            time: '21:30:03',
            level: 'INFO',
            message: 'Windows service status checked.',
        },
        {
            time: '21:30:05',
            level: 'INFO',
            message: 'Batch file execution started.',
        },
        {
            time: '21:30:12',
            level: 'WARN',
            message: 'Waiting for process response.',
        },
        {
            time: '21:30:18',
            level: 'INFO',
            message: 'Process monitoring active.',
        },
    ];

    // 프로세스 샘플 데이터
    const processList = [
        {
            name: 'Scheduler.exe',
            pid: 1248,
            cpu: '2.4%',
            memory: '128 MB',
            status: 'Running',
        },
        {
            name: 'cmd.exe',
            pid: 2316,
            cpu: '0.8%',
            memory: '24 MB',
            status: 'Running',
        },
        {
            name: 'BatchJob.exe',
            pid: 3420,
            cpu: '5.2%',
            memory: '256 MB',
            status: 'Running',
        },
    ];

    // 서버 강제 실행
    const handleForceRun = () => {
        console.log(`${server.name} 강제 실행 요청`);
        setIsForceAlertOpen(false);
    };

    return (
        <>
            <div className={`rounded-xl border-2 p-[2px] ${status.border}`}>
                <Card className="h-full border-0 shadow-none">
                    <CardHeader className="space-y-3 p-3 pb-2">
                        <div className="flex items-start justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                                    <Server className="size-4 text-muted-foreground" />
                                </div>

                                <div className="min-w-0">
                                    <CardTitle className="truncate text-sm font-semibold">
                                        {server.name}
                                    </CardTitle>

                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        {server.ip}
                                    </p>
                                </div>
                            </div>

                            {/* 서버 메뉴 */}
                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    render={
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="size-7 shrink-0"
                                            aria-label={`${server.name} 메뉴`}
                                        />
                                    }
                                >
                                    <EllipsisVertical className="size-4" />
                                </DropdownMenuTrigger>

                                <DropdownMenuContent align="end" className="w-52">
                                    <DropdownMenuItem
                                        onClick={() => setIsForceAlertOpen(true)}
                                    >
                                        <Play className="size-4" />
                                        강제 실행
                                    </DropdownMenuItem>

                                    <DropdownMenuItem
                                        onClick={() => setDialogType('syslog')}
                                    >
                                        <FileText className="size-4" />
                                        Syslog 보기
                                    </DropdownMenuItem>

                                    <DropdownMenuSeparator />

                                    <DropdownMenuItem
                                        onClick={() => setDialogType('process')}
                                    >
                                        <Terminal className="size-4" />
                                        현재 실행 중인 프로세스
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

                        <div className="flex items-center justify-between">
                            <Badge
                                variant="outline"
                                className={`gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${status.badgeClass}`}
                            >
                                <StatusIcon
                                    className={`size-3 ${server.status === 'running'
                                            ? 'animate-spin'
                                            : ''
                                        }`}
                                />

                                {status.label}
                            </Badge>

                            <span className="text-[11px] font-medium text-muted-foreground">
                                #{String(server.id).padStart(2, '0')}
                            </span>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-2.5 p-3 pt-2">
                        {/* 마지막 스케줄 실행 */}
                        <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-2.5 py-2">
                            <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted">
                                <CalendarClock className="size-3.5 text-muted-foreground" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-[11px] text-muted-foreground">
                                    마지막 스케줄 실행
                                </p>

                                <p className="truncate text-xs font-semibold tabular-nums">
                                    {server.lastRunAt}
                                </p>
                            </div>
                        </div>

                        {/* Windows 업데이트 버전 */}
                        <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-2.5 py-2">
                            <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted">
                                <Monitor className="size-3.5 text-muted-foreground" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-[11px] text-muted-foreground">
                                    Windows 업데이트 버전
                                </p>

                                <p className="truncate text-xs font-semibold">
                                    {server.windowsVersion}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* 서버 강제 실행 Alert Dialog */}
            <AlertDialog
                open={isForceAlertOpen}
                onOpenChange={setIsForceAlertOpen}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-muted">
                            <Play className="size-5 text-muted-foreground" />
                        </div>

                        <AlertDialogTitle>
                            서버 강제 실행
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            다음 서버의 스케줄을 강제로 실행하시겠습니까?
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <div className="rounded-lg border bg-muted/30 p-3">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-sm text-muted-foreground">
                                서버 이름
                            </span>

                            <span className="text-sm font-semibold">
                                {server.name}
                            </span>
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-3">
                            <span className="text-sm text-muted-foreground">
                                IP 주소
                            </span>

                            <span className="font-mono text-sm font-medium">
                                {server.ip}
                            </span>
                        </div>
                    </div>

                    <AlertDialogFooter>
                        <AlertDialogCancel>
                            취소
                        </AlertDialogCancel>

                        <AlertDialogAction
                            onClick={handleForceRun}
                        >
                            강제 실행
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Syslog Dialog */}
            <Dialog
                open={dialogType === 'syslog'}
                onOpenChange={(open) => !open && setDialogType(null)}
            >
                <DialogContent className="!w-[96vw] !max-w-[1500px] !max-h-[92vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <FileText className="size-5" />
                            Syslog
                        </DialogTitle>

                        <DialogDescription>
                            {server.name} ({server.ip})의 시스템 로그입니다.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="max-h-[420px] space-y-2 overflow-y-auto rounded-lg border bg-muted/30 p-3">
                        {syslogList.map((log, index) => (
                            <div
                                key={index}
                                className="flex flex-col gap-1 rounded-md bg-background p-3 sm:flex-row sm:items-start sm:gap-3"
                            >
                                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                                    {log.time}
                                </span>

                                <Badge variant="outline" className="w-fit">
                                    {log.level}
                                </Badge>

                                <p className="min-w-0 break-all font-mono text-xs">
                                    {log.message}
                                </p>
                            </div>
                        ))}
                    </div>
                </DialogContent>
            </Dialog>

            {/* Process Dialog */}
            <Dialog
                open={dialogType === 'process'}
                onOpenChange={(open) => !open && setDialogType(null)}
            >
                <DialogContent className="!w-[96vw] !max-w-[1500px] !max-h-[92vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Terminal className="size-5" />
                            실행 중인 프로세스
                        </DialogTitle>

                        <DialogDescription>
                            {server.name} ({server.ip})에서 실행 중인 프로세스 목록입니다.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between rounded-lg bg-muted p-3">
                            <div className="flex items-center gap-2">
                                <Activity className="size-4 text-muted-foreground" />

                                <span className="text-sm font-medium">
                                    실행 중인 프로세스
                                </span>
                            </div>

                            <Badge variant="secondary">
                                {processList.length}개
                            </Badge>
                        </div>

                        <div className="max-h-[350px] space-y-2 overflow-y-auto">
                            {processList.map((process) => (
                                <div
                                    key={process.pid}
                                    className="rounded-lg border p-3"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex min-w-0 items-center gap-2">
                                            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted">
                                                <Terminal className="size-4 text-muted-foreground" />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold">
                                                    {process.name}
                                                </p>

                                                <p className="text-xs text-muted-foreground">
                                                    PID: {process.pid}
                                                </p>
                                            </div>
                                        </div>

                                        <Badge variant="outline">
                                            {process.status}
                                        </Badge>
                                    </div>

                                    <div className="mt-3 grid grid-cols-2 gap-2">
                                        <div className="rounded-md bg-muted/50 p-2">
                                            <p className="text-[11px] text-muted-foreground">
                                                CPU
                                            </p>

                                            <p className="text-sm font-semibold">
                                                {process.cpu}
                                            </p>
                                        </div>

                                        <div className="rounded-md bg-muted/50 p-2">
                                            <p className="text-[11px] text-muted-foreground">
                                                메모리
                                            </p>

                                            <p className="text-sm font-semibold">
                                                {process.memory}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}

export default ServerCard;
