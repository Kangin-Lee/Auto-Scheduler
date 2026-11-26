import { AlertTriangle, Lock } from 'lucide-react';
import { useScheduleExecution } from '@/contexts/ScheduleExecutionContext';

function ScheduleRunningAlert() {
  const { isScheduleRunning } = useScheduleExecution();

  if (!isScheduleRunning) return null;

  return (
    <div className="border-b border-red-500/30 bg-red-500/10 px-5 py-3">
      <div className="flex items-center gap-3">
        <AlertTriangle className="size-5 shrink-0 text-red-500" />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-red-700 dark:text-red-400">
            스케줄 실행 중
          </p>

          <p className="text-xs text-red-700/80 dark:text-red-400/80">
            스케줄이 실행 중입니다. 실행이 완료될 때까지 서버 관리 및
            스케줄 설정 메뉴는 사용할 수 없습니다.
          </p>
        </div>

        <Lock className="size-4 shrink-0 text-red-600 dark:text-red-400" />
      </div>
    </div>
  );
}

export default ScheduleRunningAlert;