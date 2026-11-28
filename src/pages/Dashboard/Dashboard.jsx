
import { useEffect, useState } from 'react';

import {
    Server,
    CheckCircle2,
    AlertTriangle,
    CalendarClock,
    Clock,
    Play,
    Square,
    Pause,
    LoaderCircle,
} from 'lucide-react';

import ServerCard from '@/pages/Dashboard/components/ServerCard';

import {
    Card,
    CardContent,
} from '@/components/ui/card';

import { Button } from '@/components/ui/button';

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

import PageHeader from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/badge';


// 다음 스케줄까지 남은 시간 계산
const getRemainingTime = () => {
    const now = new Date();

    const nextSchedule = new Date();
    nextSchedule.setHours(21, 30, 0, 0);

    // 오늘 실행 시간이 지났으면 다음 날로 설정
    if (now >= nextSchedule) {
        nextSchedule.setDate(nextSchedule.getDate() + 1);
    }

    const diff = Math.max(0, nextSchedule - now);

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor(
        (diff % (1000 * 60)) / 1000
    );

    return {
        text: [
            String(hours).padStart(2, '0'),
            String(minutes).padStart(2, '0'),
            String(seconds).padStart(2, '0'),
        ].join(':'),
        totalSeconds: Math.floor(diff / 1000),
    };
};


// 샘플 서버 데이터
const servers = Array.from({ length: 24 }, (_, index) => {
    const serverNumber = index + 1;

    let status = 'pending';

    if (serverNumber <= 8) {
        status = 'completed';
    } else if (serverNumber === 9) {
        status = 'running';
    }

    return {
        id: serverNumber,
        name: `SERVER-${String(serverNumber).padStart(2, '0')}`,
        ip: `192.168.0.${101 + index}`,
        status,
        lastRunAt: `2026-11-25 ${String(18 + Math.floor(index / 6)).padStart(2, '0')}:${String((index * 7) % 60).padStart(2, '0')}:00`,
        windowsVersion:
            serverNumber % 2 === 0
                ? 'Windows Server 2022 · 20348.4405'
                : 'Windows Server 2019 · 17763.7919',
    };
});


// 서버 상태 설정
const statusConfig = {
    completed: {
        label: '완료',
        badge: 'secondary',
        border: 'border-emerald-500',
        icon: CheckCircle2,
        iconColor: 'text-emerald-500',
    },
    running: {
        label: '실행 중',
        badge: 'default',
        border: 'server-card-running',
        icon: LoaderCircle,
        iconColor: 'text-emerald-500',
    },
    pending: {
        label: '실행 전',
        badge: 'outline',
        border: 'border-border',
        icon: Clock,
        iconColor: 'text-muted-foreground',
    },
    error: {
        label: '오류',
        badge: 'destructive',
        border: 'border-red-500',
        icon: AlertTriangle,
        iconColor: 'text-red-500',
    },
};


// Alert Dialog 설정
const actionConfig = {
    force: {
        title: '전체 강제 실행',
        description:
            '전체 서버에 등록된 스케줄을 강제로 실행하시겠습니까?',
        confirmText: '강제 실행',
        icon: Play,
        variant: 'default',
    },
    stop: {
        title: '긴급 중단',
        description:
            '현재 실행 중인 모든 작업을 긴급 중단하시겠습니까? 실행 중인 작업이 즉시 중단될 수 있습니다.',
        confirmText: '긴급 중단',
        icon: Square,
        variant: 'destructive',
    },
    pause: {
        title: '스케줄 일시중지',
        description:
            '등록된 스케줄의 자동 실행을 일시중지하시겠습니까?',
        confirmText: '일시중지',
        icon: Pause,
        variant: 'default',
    },
};


function Dashboard() {
    // 다음 스케줄 카운트다운
    const [remainingTime, setRemainingTime] = useState(
        getRemainingTime
    );

    // Alert Dialog 상태
    const [activeAction, setActiveAction] = useState(null);
    const [isAlertOpen, setIsAlertOpen] = useState(false);

    // 카운트다운 타이머
    useEffect(() => {
        const timer = setInterval(() => {
            setRemainingTime(getRemainingTime());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // 남은 시간에 따른 카운트다운 색상
    const countdownColor =
        remainingTime.totalSeconds <= 15 * 60
            ? 'text-red-500'
            : remainingTime.totalSeconds <= 60 * 60
                ? 'text-orange-500'
                : 'text-blue-500';

    // 서버 통계
    const completedCount = servers.filter(
        (server) => server.status === 'completed'
    ).length;

    const errorCount = servers.filter(
        (server) => server.status === 'error'
    ).length;

    const stats = [
        {
            title: '전체 서버',
            value: servers.length,
            description: '등록된 서버',
            icon: Server,
        },
        {
            title: '정상 작동',
            value: servers.length - errorCount,
            description: '정상 상태 서버',
            icon: CheckCircle2,
            color: 'text-emerald-500',
        },
        {
            title: '오류 발생',
            value: errorCount,
            description: '오류 상태 서버',
            icon: AlertTriangle,
            color: 'text-red-500',
        },
        {
            title: '다음 스케줄',
            value: `-${remainingTime.text}`,
            description: '다음 실행까지 남은 시간',
            icon: CalendarClock,
            color: countdownColor,
        },
    ];

    // 실행 상태 요약
    const statusCounts = [
        {
            label: '완료',
            count: completedCount,
            color: 'bg-emerald-500',
            badgeClass: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        },
        {
            label: '실행 중',
            count: servers.filter(
                (server) => server.status === 'running'
            ).length,
            color: 'bg-blue-500',
            badgeClass: 'border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400',
        },
        {
            label: '실행 전',
            count: servers.filter(
                (server) => server.status === 'pending'
            ).length,
            color: 'bg-slate-500',
            badgeClass: 'border-slate-500/30 bg-slate-500/10 text-slate-600 dark:text-slate-400',
        },
        {
            label: '오류',
            count: errorCount,
            color: 'bg-red-500',
            badgeClass: 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400',
        },
    ];

    // Alert Dialog 열기
    const openActionDialog = (action) => {
        setActiveAction(action);
        setIsAlertOpen(true);
    };

    // 확인 버튼 클릭
    const handleConfirmAction = () => {
        switch (activeAction) {
            case 'force':
                console.log('전체 강제 실행 요청');
                break;

            case 'stop':
                console.log('긴급 중단 요청');
                break;

            case 'pause':
                console.log('스케줄 일시중지 요청');
                break;

            default:
                break;
        }

        setIsAlertOpen(false);
    };

    const currentAction = activeAction
        ? actionConfig[activeAction]
        : null;

    const ActionIcon = currentAction?.icon;

    return (
        <div className="space-y-6">
            <PageHeader
                title="대시보드"
                description="서버 및 스케줄 실행 현황을 확인합니다."
            />

            {/* 통계 카드 */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <Card key={stat.title}>
                            <CardContent className="flex items-center justify-between px-4 py-3">
                                <div className="space-y-0.5">
                                    <p className="text-xs text-muted-foreground">
                                        {stat.title}
                                    </p>

                                    <p
                                        className={`text-xl font-bold tabular-nums ${stat.title === '다음 스케줄'
                                            ? `font-mono tracking-tight ${stat.color}`
                                            : ''
                                            }`}
                                    >
                                        {stat.value}
                                    </p>

                                    <p className="text-[11px] text-muted-foreground">
                                        {stat.description}
                                    </p>
                                </div>

                                <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                                    <Icon
                                        className={`size-4 ${stat.color || 'text-muted-foreground'}`}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* 서버 실행 관리 */}
            <section className="space-y-4">
                <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
                    <div>
                        <h2 className="text-lg font-semibold">
                            서버 실행 관리
                        </h2>

                        <p className="text-sm text-muted-foreground">
                            서버별 스케줄 실행 상태를 확인하고 제어합니다.
                        </p>
                    </div>

                    {/* 실행 제어 버튼 */}
                    <div className="flex flex-wrap gap-2">
                        <Button
                            size="sm"
                            className="h-8 gap-1.5"
                            onClick={() => openActionDialog('force')}
                        >
                            <Play className="size-3.5" />
                            전체 강제 실행
                        </Button>

                        <Button
                            size="sm"
                            variant="destructive"
                            className="h-8 gap-1.5"
                            onClick={() => openActionDialog('stop')}
                        >
                            <Square className="size-3.5" />
                            긴급 중단
                        </Button>

                        <Button
                            size="sm"
                            variant="outline"
                            className="h-8 gap-1.5"
                            onClick={() => openActionDialog('pause')}
                        >
                            <Pause className="size-3.5" />
                            스케줄 일시정지
                        </Button>
                    </div>
                </div>

                {/* 실행 상태 요약 */}
                <div className="flex flex-wrap items-center gap-2">
                    {statusCounts.map((item) => (
                        <Badge
                            key={item.label}
                            variant="outline"
                            className={`gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${item.badgeClass}`}
                        >
                            <span
                                className={`size-2 rounded-full ${item.color}`}
                            />

                            <span>{item.label}</span>

                            <span className="font-bold tabular-nums">
                                {item.count}
                            </span>
                        </Badge>
                    ))}
                </div>

                {/* 서버 카드 */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                    {servers.map((server) => (
                        <ServerCard
                            key={server.id}
                            server={server}
                        />
                    ))}
                </div>
            </section>

            {/* 실행 확인 Alert Dialog */}
            <AlertDialog
                open={isAlertOpen}
                onOpenChange={setIsAlertOpen}
                onOpenChangeComplete={(open) => {
                    // 닫힘 애니메이션이 끝난 뒤 콘텐츠 초기화
                    if (!open) {
                        setActiveAction(null);
                    }
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-muted">
                            {ActionIcon && (
                                <ActionIcon
                                    className={`size-5 ${activeAction === 'stop'
                                        ? 'text-destructive'
                                        : 'text-muted-foreground'
                                        }`}
                                />
                            )}
                        </div>

                        <AlertDialogTitle>
                            {currentAction?.title}
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            {currentAction?.description}
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel>
                            취소
                        </AlertDialogCancel>

                        <AlertDialogAction
                            variant={currentAction?.variant || 'default'}
                            onClick={handleConfirmAction}
                        >
                            {currentAction?.confirmText}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

export default Dashboard;
