
import { useState } from 'react';

import {
  Plus,
  Clock,
  Server,
  Timer,
  Repeat,
  ShieldAlert,
  CalendarDays,
  Pencil,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';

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
import ScheduleFormDialog from './ScheduleFormDialog';

const initialSchedules = [
  {
    id: 1,
    name: 'DB Backup',
    servers: ['PROD-DB-01'],
    scheduleType: 'DAILY',
    dayOfMonth: '1',
    dayOfWeek: 'MON',
    executionTime: '00:00',
    repeatMinutes: 1440,
    serverIntervalSeconds: 10,
    failurePolicy: 'RETRY',
    retryCount: 3,
  },
  {
    id: 2,
    name: 'Log Cleanup',
    servers: ['APP-SERVER-01'],
    scheduleType: 'DAILY',
    dayOfMonth: '1',
    dayOfWeek: 'MON',
    executionTime: '02:00',
    repeatMinutes: 1440,
    serverIntervalSeconds: 5,
    failurePolicy: 'STOP',
    retryCount: 3,
  },
  {
    id: 3,
    name: 'Data Sync',
    servers: ['PROD-DB-01', 'PROD-DB-02'],
    scheduleType: 'WEEKLY',
    dayOfMonth: '1',
    dayOfWeek: 'MON',
    executionTime: '09:00',
    repeatMinutes: 30,
    serverIntervalSeconds: 15,
    failurePolicy: 'RETRY',
    retryCount: 2,
  },
  {
    id: 4,
    name: 'Health Check',
    servers: ['__ALL_SERVERS__'],
    scheduleType: 'MONTHLY',
    dayOfMonth: '15',
    dayOfWeek: 'MON',
    executionTime: '00:00',
    repeatMinutes: 60,
    serverIntervalSeconds: 3,
    failurePolicy: 'SKIP',
    retryCount: 3,
  },
];

const weekdays = {
  MON: '월요일',
  TUE: '화요일',
  WED: '수요일',
  THU: '목요일',
  FRI: '금요일',
  SAT: '토요일',
  SUN: '일요일',
};

// 반복 주기 표시
const formatRepeatMinutes = (minutes) => {
  if (minutes >= 1440 && minutes % 1440 === 0) {
    return `${minutes / 1440}일`;
  }

  if (minutes >= 60 && minutes % 60 === 0) {
    return `${minutes / 60}시간`;
  }

  return `${minutes}분`;
};

// 실행 일정 표시
const formatSchedule = (schedule) => {
  switch (schedule.scheduleType) {
    case 'MONTHLY':
      return `매월 ${schedule.dayOfMonth}일`;

    case 'WEEKLY':
      return `매주 ${weekdays[schedule.dayOfWeek] ?? schedule.dayOfWeek}`;

    case 'DAILY':
      return `매일 ${schedule.executionTime}`;

    default:
      return '-';
  }
};

// 실패 정책 표시
const formatFailurePolicy = (schedule) => {
  switch (schedule.failurePolicy) {
    case 'SKIP':
      return 'SKIP (다음 서버 진행)';

    case 'STOP':
      return 'STOP (전체 중단)';

    case 'RETRY':
      return `RETRY (${schedule.retryCount}회 재시도)`;

    default:
      return schedule.failurePolicy;
  }
};

function ScheduleSettings() {
  const [schedules, setSchedules] = useState(initialSchedules);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // 수정 대상 스케줄
  const [selectedSchedule, setSelectedSchedule] = useState(null);

  // 현재 활성화된 스케줄 ID
  const [activeScheduleId, setActiveScheduleId] = useState(1);

  // 활성화 / 비활성화 확인 대기 상태
  const [pendingToggle, setPendingToggle] = useState(null);

  // 스케줄 등록 모달 열기
  const handleOpenRegister = () => {
    setSelectedSchedule(null);
    setIsDialogOpen(true);
  };

  // 스케줄 수정 모달 열기
  const handleOpenEdit = (schedule) => {
    setSelectedSchedule(schedule);
    setIsDialogOpen(true);
  };

  // 활성화 / 비활성화 확인 Dialog 열기
  const handleToggle = (id, checked) => {
    setPendingToggle({ id, checked });
  };

  // 활성화 / 비활성화 확인
  const handleConfirmToggle = () => {
    if (!pendingToggle) return;

    const { id, checked } = pendingToggle;

    setActiveScheduleId(checked ? id : null);
    setPendingToggle(null);
  };

  // 활성화 / 비활성화 취소
  const handleCancelToggle = () => {
    setPendingToggle(null);
  };

  // 스케줄 등록 및 수정
  const handleSaveSchedule = async (values) => {
    if (selectedSchedule) {
      // 기존 스케줄 수정
      setSchedules((prev) =>
        prev.map((schedule) =>
          schedule.id === selectedSchedule.id
            ? {
                ...schedule,
                ...values,
              }
            : schedule
        )
      );
    } else {
      // 신규 스케줄 등록
      const newSchedule = {
        id: Date.now(),
        ...values,
      };

      setSchedules((prev) => [...prev, newSchedule]);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="스케줄 설정"
        description="자동 실행 작업과 실행 주기를 설정합니다."
        actions={
          <Button onClick={handleOpenRegister}>
            <Plus size={16} />
            스케줄 등록
          </Button>
        }
      />

      {/* 스케줄 카드 */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {schedules.map((schedule) => {
          const isActive = activeScheduleId === schedule.id;

          return (
            <Card
              key={schedule.id}
              className={`
                relative p-0 transition-all duration-200
                ${
                  isActive
                    ? 'border-2 border-emerald-500 bg-emerald-500/10 shadow-md shadow-emerald-500/10'
                    : 'border border-border bg-card hover:border-muted-foreground/40'
                }
              `}
            >
              <CardContent className="p-4">
                {/* 카드 상단 */}
                <div className="mb-3 flex items-center justify-between">
                  <div
                    className={`
                      flex size-9 items-center justify-center rounded-lg transition-colors
                      ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-primary/10 text-primary'
                      }
                    `}
                  >
                    <Clock size={18} />
                  </div>

                  {/* 활성화 토글 */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-semibold ${
                        isActive
                          ? 'text-primary'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {isActive ? '활성화' : '비활성화'}
                    </span>

                    <Switch
                      checked={isActive}
                      onCheckedChange={(checked) =>
                        handleToggle(schedule.id, checked)
                      }
                      aria-label={`${schedule.name} 활성화`}
                    />
                  </div>
                </div>

                {/* 스케줄 이름 */}
                <h3
                  className={`font-semibold ${
                    isActive ? 'text-primary' : ''
                  }`}
                >
                  {schedule.name}
                </h3>

                {/* 실행 대상 서버 */}
                <div className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
                  <Server
                    size={13}
                    className="mt-0.5 shrink-0"
                  />

                  <span className="break-all">
                    {schedule.servers.includes('__ALL_SERVERS__')
                      ? '전체 서버'
                      : schedule.servers.join(', ')}
                  </span>
                </div>

                {/* 실행 설정 */}
                <div className="mt-3 space-y-2.5 border-t pt-3">
                  {/* 실행 일정 */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarDays size={14} />
                      실행 일정
                    </div>

                    <span className="text-right text-sm font-semibold">
                      {formatSchedule(schedule)}
                    </span>
                  </div>

                  {/* 반복 주기 */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Repeat size={14} />
                      반복 주기
                    </div>

                    <span className="text-sm font-semibold">
                      {formatRepeatMinutes(schedule.repeatMinutes)}
                    </span>
                  </div>

                  {/* 서버 간 실행 간격 */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Timer size={14} />
                      서버 간 실행 간격
                    </div>

                    <span className="text-sm font-semibold tabular-nums">
                      {schedule.serverIntervalSeconds}초
                    </span>
                  </div>

                  {/* 실패 정책 */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ShieldAlert size={14} />
                      실패 시 정책
                    </div>

                    <span className="text-right text-sm font-semibold">
                      {formatFailurePolicy(schedule)}
                    </span>
                  </div>
                </div>

                {/* 설정 변경 버튼 */}
                <div className="mt-3 flex justify-end border-t pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenEdit(schedule)}
                  >
                    <Pencil size={14} />
                    설정 변경
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 등록 / 수정 모달 */}
      <ScheduleFormDialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          setIsDialogOpen(open);

          if (!open) {
            setSelectedSchedule(null);
          }
        }}
        onSubmit={handleSaveSchedule}
        initialValues={selectedSchedule}
      />

      {/* 활성화 / 비활성화 확인 Dialog */}
      <AlertDialog
        open={Boolean(pendingToggle)}
        onOpenChange={(open) => {
          if (!open) {
            handleCancelToggle();
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {pendingToggle?.checked
                ? '스케줄을 활성화하시겠습니까?'
                : '스케줄을 비활성화하시겠습니까?'}
            </AlertDialogTitle>

            <AlertDialogDescription>
              {pendingToggle?.checked
                ? '해당 스케줄을 활성화합니다. 기존에 활성화된 스케줄이 있다면 비활성화됩니다.'
                : '해당 스케줄의 자동 실행이 중단됩니다. 계속하시겠습니까?'}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCancelToggle}>
              취소
            </AlertDialogCancel>

            <AlertDialogAction onClick={handleConfirmToggle}>
              확인
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default ScheduleSettings;
