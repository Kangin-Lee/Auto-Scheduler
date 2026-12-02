import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import {
    AlertCircle,
    CheckCircle2,
    Clock3,
    History,
    Search,
    Server,
} from 'lucide-react';

import PageHeader from '@/components/layout/PageHeader';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

import { schedules } from './data/historyData';

function ExecutionHistory() {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');

    const filteredSchedules = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        if (!keyword) return schedules;

        return schedules.filter(
            (schedule) =>
                schedule.name.toLowerCase().includes(keyword) ||
                schedule.server.toLowerCase().includes(keyword)
        );
    }, [search]);

    return (
        <div className="space-y-5">
            <PageHeader
                title="실행 이력"
                description="스케줄별 실행 결과와 상세 정보를 확인합니다."
            />

            {/* 검색 영역 */}
            <div className="flex justify-end">
                <div className="relative w-full sm:w-72">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="스케줄명 또는 서버명 검색"
                        className="pl-9"
                    />
                </div>
            </div>

            {/* 스케줄 목록 */}
            <Accordion
                multiple
                className="space-y-3"
            >
                {filteredSchedules.map((schedule) => {
                    const hasFailure = schedule.failCount > 0;

                    return (
                        <AccordionItem
                            key={schedule.id}
                            value={schedule.id}
                            className="overflow-hidden rounded-xl border bg-card"
                        >
                            <AccordionTrigger className="px-5 py-4 hover:no-underline">
                                <div className="flex min-w-0 flex-1 flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <History className="size-5" />
                                        </div>

                                        <div className="min-w-0 space-y-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="font-semibold">
                                                    {schedule.name}
                                                </span>

                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        hasFailure
                                                            ? 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                                                            : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                                    }
                                                >
                                                    {hasFailure
                                                        ? '오류 있음'
                                                        : '정상'}
                                                </Badge>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Clock3 className="size-3.5" />
                                                    {schedule.frequency}
                                                </span>

                                                <span className="flex items-center gap-1">
                                                    <Server className="size-3.5" />
                                                    {schedule.server}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-4 pr-2 text-xs text-muted-foreground">
                                        <span>
                                            총{' '}
                                            <strong className="text-foreground">
                                                {schedule.totalRuns}
                                            </strong>
                                            회
                                        </span>

                                        <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                                            <CheckCircle2 className="size-3.5" />
                                            {schedule.successCount}
                                        </span>

                                        <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                                            <AlertCircle className="size-3.5" />
                                            {schedule.failCount}
                                        </span>
                                    </div>
                                </div>
                            </AccordionTrigger>

                            <AccordionContent className="border-t bg-muted/20 px-5 py-5">
                                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                    <Card>
                                        <CardContent className="flex items-center gap-3 p-4">
                                            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <History className="size-4" />
                                            </div>

                                            <div>
                                                <p className="text-xs text-muted-foreground">
                                                    총 실행 횟수
                                                </p>
                                                <p className="text-lg font-semibold tabular-nums">
                                                    {schedule.totalRuns}회
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardContent className="flex items-center gap-3 p-4">
                                            <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                                <CheckCircle2 className="size-4" />
                                            </div>

                                            <div>
                                                <p className="text-xs text-muted-foreground">
                                                    실행 성공
                                                </p>
                                                <p className="text-lg font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                                                    {schedule.successCount}회
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardContent className="flex items-center gap-3 p-4">
                                            <div className="flex size-9 items-center justify-center rounded-lg bg-red-500/10 text-red-600 dark:text-red-400">
                                                <AlertCircle className="size-4" />
                                            </div>

                                            <div>
                                                <p className="text-xs text-muted-foreground">
                                                    실행 실패
                                                </p>
                                                <p className="text-lg font-semibold tabular-nums text-red-600 dark:text-red-400">
                                                    {schedule.failCount}회
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardContent className="flex items-center gap-3 p-4">
                                            <div className="flex size-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                                                <Clock3 className="size-4" />
                                            </div>

                                            <div>
                                                <p className="text-xs text-muted-foreground">
                                                    누적 소요 시간
                                                </p>
                                                <p className="text-lg font-semibold tabular-nums">
                                                    {schedule.totalDuration}
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                <div className="mt-4 flex flex-col gap-3 rounded-lg border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <p className="text-xs text-muted-foreground">
                                            최근 실행 시간
                                        </p>
                                        <p className="mt-1 text-sm font-medium">
                                            {schedule.lastRun}
                                        </p>
                                    </div>

                                    <Button
                                        onClick={() =>
                                            navigate(`/history/${schedule.id}`)
                                        }
                                    >
                                        실행회차 상세보기
                                    </Button>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    );
                })}
            </Accordion>

            {filteredSchedules.length === 0 && (
                <div className="rounded-xl border border-dashed py-16 text-center">
                    <Search className="mx-auto size-8 text-muted-foreground/50" />
                    <p className="mt-3 font-medium">
                        검색 결과가 없습니다.
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        다른 검색어를 입력해 주세요.
                    </p>
                </div>
            )}
        </div>
    );
}

export default ExecutionHistory;