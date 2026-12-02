import { useNavigate, useParams } from 'react-router';

import {
    AlertCircle,
    ArrowLeft,
    CheckCircle2,
    Clock3,
    Server,
    Terminal,
} from 'lucide-react';

import PageHeader from '@/components/layout/PageHeader';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

import {
    Trace,
    TraceCollapsible,
    TraceCollapsibleContent,
    TraceCollapsibleTrigger,
    TraceDescription,
    TraceIcon,
    TraceLine,
    TraceTitle,
} from '@/components/ui/trace';

import {
    getExecutionById,
    getScheduleById,
} from './data/historyData';

function ExecutionHistoryDetail() {
    const navigate = useNavigate();
    const { scheduleId, executionId } = useParams();

    const schedule = getScheduleById(scheduleId);
    const execution = getExecutionById(executionId, scheduleId);

    if (!schedule || !execution) {
        return (
            <div className="space-y-4">
                <PageHeader
                    title="실행 상세"
                    description="요청한 실행 이력을 찾을 수 없습니다."
                />

                <Button onClick={() => navigate(`/history/${scheduleId}`)}>
                    <ArrowLeft className="mr-2 size-4" />
                    실행 이력으로
                </Button>
            </div>
        );
    }

    const successCount = execution.steps.filter(
        (step) => step.status === 'success'
    ).length;

    const failCount = execution.steps.filter(
        (step) => step.status === 'error'
    ).length;

    const isSuccess = execution.status === '성공';

    const getTraceStatus = (status) => {
        if (status === 'error') return 'error';
        if (status === 'running') return 'running';
        if (status === 'pending') return 'pending';

        return undefined;
    };

    const getStepIcon = (status) => {
        if (status === 'error') {
            return <AlertCircle className="size-4 text-red-500" />;
        }

        if (status === 'running') {
            return <Clock3 className="size-4 text-blue-500" />;
        }

        return <CheckCircle2 className="size-4 text-emerald-500" />;
    };

    return (
        <div className="space-y-6">
            <PageHeader
                title="실행 상세"
                description={`${schedule.name} 스케줄의 실행 결과와 상세 로그를 확인합니다.`}
                actions={
                    <Button
                        variant="outline"
                        onClick={() => navigate(`/history/${scheduleId}`)}
                    >
                        <ArrowLeft className="mr-2 size-4" />
                        실행 이력으로
                    </Button>
                }
            />

            <Card>
                <CardContent className="space-y-5 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">
                                실행 ID
                            </p>
                            <h2 className="mt-1 text-xl font-semibold">
                                #{execution.id}
                            </h2>
                        </div>

                        <Badge
                            variant="outline"
                            className={
                                isSuccess
                                    ? 'w-fit border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                    : 'w-fit border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                            }
                        >
                            {isSuccess ? (
                                <CheckCircle2 className="mr-1 size-3.5" />
                            ) : (
                                <AlertCircle className="mr-1 size-3.5" />
                            )}
                            {execution.status}
                        </Badge>
                    </div>

                    <div className="grid gap-4 border-t pt-5 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <p className="text-xs text-muted-foreground">
                                스케줄명
                            </p>
                            <p className="mt-1 font-medium">
                                {schedule.name}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-muted-foreground">
                                실행 시간
                            </p>
                            <p className="mt-1 font-medium">
                                {execution.start}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-muted-foreground">
                                소요 시간
                            </p>
                            <p className="mt-1 font-medium">
                                {execution.duration}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-muted-foreground">
                                실행 대상
                            </p>
                            <p className="mt-1 flex items-center gap-1.5 font-medium">
                                <Server className="size-4 text-muted-foreground" />
                                {execution.server}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold">
                            실행 상세 로그
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            실행 대상별 처리 결과와 로그를 확인할 수 있습니다.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                        <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="size-4" />
                            성공 {successCount}
                        </span>

                        <span className="flex items-center gap-1.5 text-red-600 dark:text-red-400">
                            <AlertCircle className="size-4" />
                            실패 {failCount}
                        </span>
                    </div>
                </div>

                <Card>
                    <CardContent className="p-5">
                        <Trace>
                            {execution.steps.map((step) => (
                                <TraceCollapsible
                                    key={step.id}
                                    defaultOpen={step.status === 'error'}
                                >
                                    <TraceCollapsibleTrigger>
                                        <TraceLine
                                            status={getTraceStatus(step.status)}
                                            className="items-center"
                                        >
                                            <TraceIcon>
                                                {getStepIcon(step.status)}
                                            </TraceIcon>

                                            <TraceTitle className="text-sm">
                                                {step.title}
                                            </TraceTitle>

                                            <TraceDescription className="ml-auto shrink-0 text-xs">
                                                {step.duration}
                                            </TraceDescription>
                                        </TraceLine>
                                    </TraceCollapsibleTrigger>

                                    <TraceCollapsibleContent>
                                        <div className="ml-7 space-y-3 pb-4">
                                            <p className="text-sm text-muted-foreground">
                                                {step.description}
                                            </p>

                                            <div className="overflow-hidden rounded-lg border bg-muted/40">
                                                <div className="flex items-center gap-2 border-b px-3 py-2">
                                                    <Terminal className="size-3.5 text-muted-foreground" />
                                                    <span className="text-xs font-medium text-muted-foreground">
                                                        실행 로그
                                                    </span>

                                                    <Badge
                                                        variant="outline"
                                                        className={
                                                            step.status === 'error'
                                                                ? 'ml-auto border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                                                                : 'ml-auto border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                                        }
                                                    >
                                                        {step.status === 'error'
                                                            ? '실패'
                                                            : '성공'}
                                                    </Badge>
                                                </div>

                                                <pre className="overflow-x-auto whitespace-pre-wrap break-all p-3 font-mono text-xs leading-6 text-muted-foreground">
                                                    {step.log}
                                                </pre>
                                            </div>
                                        </div>
                                    </TraceCollapsibleContent>
                                </TraceCollapsible>
                            ))}
                        </Trace>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default ExecutionHistoryDetail;