import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';

import {
    AlertCircle,
    ArrowLeft,
    CheckCircle2,
    Clock3,
    History,
    Server,
} from 'lucide-react';

import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/common/DataTable';
import DataExport from '@/components/common/DataExport';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

import { ExecutionHistoryColumns } from './ExcutionHistoryColumns';

import {
    getHistoriesBySchedule,
    getScheduleById,
} from './data/historyData';

function ExecutionHistorySchedule() {
    const navigate = useNavigate();
    const { scheduleId } = useParams();

    const schedule = getScheduleById(scheduleId);

    const histories = useMemo(
        () => getHistoriesBySchedule(scheduleId),
        [scheduleId]
    );

    const exportData = useMemo(
        () =>
            histories.map((item) => ({
                '실행 ID': `#${item.id}`,
                '작업명': item.task,
                '서버': item.server,
                '실행 시간': item.start,
                '소요 시간': item.duration,
                '결과': item.status,
            })),
        [histories]
    );

    const columns = useMemo(() => ExecutionHistoryColumns, []);

    if (!schedule) {
        return (
            <div className="space-y-4">
                <PageHeader
                    title="실행 이력"
                    description="요청한 스케줄 정보를 찾을 수 없습니다."
                />

                <Button onClick={() => navigate('/history')}>
                    <ArrowLeft className="mr-2 size-4" />
                    실행 이력 목록으로
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <PageHeader
                title={schedule.name}
                description="선택한 스케줄의 실행 회차별 결과를 확인합니다."
                actions={
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            onClick={() => navigate('/history')}
                        >
                            <ArrowLeft className="mr-2 size-4" />
                            목록으로
                        </Button>

                        <DataExport
                            data={exportData}
                            fileName={`${schedule.name}_실행이력`}
                            sheetName="실행 이력"
                        />
                    </div>
                }
            />

            <Card className="p-0">
                <CardContent className="space-y-5 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-lg font-semibold">
                                    스케줄 정보
                                </h2>

                                <Badge variant="outline">
                                    {schedule.frequency}
                                </Badge>
                            </div>

                            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                                <Server className="size-4" />
                                {schedule.server}
                            </p>
                        </div>

                        <div className="text-sm text-muted-foreground">
                            최근 실행: {schedule.lastRun}
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-lg border bg-muted/20 p-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <History className="size-4" />
                                총 실행 횟수
                            </div>
                            <p className="mt-2 text-2xl font-semibold tabular-nums">
                                {schedule.totalRuns}
                                <span className="ml-1 text-sm font-normal text-muted-foreground">
                                    회
                                </span>
                            </p>
                        </div>

                        <div className="rounded-lg border bg-muted/20 p-4">
                            <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="size-4" />
                                실행 성공
                            </div>
                            <p className="mt-2 text-2xl font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                                {schedule.successCount}
                                <span className="ml-1 text-sm font-normal">
                                    회
                                </span>
                            </p>
                        </div>

                        <div className="rounded-lg border bg-muted/20 p-4">
                            <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                                <AlertCircle className="size-4" />
                                실행 실패
                            </div>
                            <p className="mt-2 text-2xl font-semibold tabular-nums text-red-600 dark:text-red-400">
                                {schedule.failCount}
                                <span className="ml-1 text-sm font-normal">
                                    회
                                </span>
                            </p>
                        </div>

                        <div className="rounded-lg border bg-muted/20 p-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock3 className="size-4" />
                                누적 소요 시간
                            </div>
                            <p className="mt-2 text-2xl font-semibold tabular-nums">
                                {schedule.totalDuration}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-3">
                <div>
                    <h2 className="text-lg font-semibold">
                        실행 회차 목록
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        실행 회차를 선택하면 해당 실행의 상세 로그를 확인할 수 있습니다.
                    </p>
                </div>

                <DataTable
                    columns={columns}
                    data={histories}
                    searchPlaceholder="작업명 또는 서버명 검색"
                    globalFilterFn="includesString"
                    enableRowReorder={false}
                    onViewDetails={(history) =>
                        navigate(
                            `/history/${schedule.id}/${history.id}`
                        )
                    }
                />
            </div>
        </div>
    );
}

export default ExecutionHistorySchedule;