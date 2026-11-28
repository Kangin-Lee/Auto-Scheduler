
import { useState } from 'react';
import { AlertTriangle, Lock, LoaderCircle } from 'lucide-react';
import { useScheduleExecution } from '@/contexts/ScheduleExecutionContext';

function ScheduleRunningAlert() {
    const { isScheduleRunning } = useScheduleExecution();

    // 진행률 (추후 실제 스케줄 진행률 데이터와 연결)
    const [progress] = useState(38);

    if (!isScheduleRunning) return null;

    return (
        <div className="sticky top-0 z-50 border-b border-red-500/30 bg-[#fee9ea] dark:bg-[#2c1113]">
            {/* Alert 내용 */}
            <div className="px-5 py-3">
                <div className="flex items-center gap-3">
                    <AlertTriangle className="size-5 shrink-0 text-red-500" />

                    <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                            <LoaderCircle className="size-4 animate-spin text-red-500" />

                            <p className="text-sm font-semibold text-red-700 dark:text-red-400">
                                스케줄 실행 중 ({progress}% 완료)
                            </p>
                        </div>

                        <p className="text-xs text-red-700/80 dark:text-red-400/80">
                            스케줄이 실행 중입니다. 실행이 완료될 때까지 서버 관리 및
                            스케줄 설정 메뉴는 사용할 수 없습니다.
                        </p>
                    </div>

                    <Lock className="size-4 shrink-0 text-red-600 dark:text-red-400" />
                </div>
            </div>

            {/* 전체 너비 프로그레스 바 */}
            <div className="h-1 w-full bg-red-500/15">
                <div
                    className="h-full bg-red-500 transition-all duration-700 ease-out"
                    style={{
                        width: `${Math.min(100, Math.max(0, progress))}%`,
                    }}
                />
            </div>
        </div>
    );
}

export default ScheduleRunningAlert;
