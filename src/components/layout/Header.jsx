import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon, Bell, CalendarClock } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';

// 다음 스케줄까지 남은 시간 계산
const getRemainingTime = () => {
  const now = new Date();

  const nextSchedule = new Date();
  nextSchedule.setHours(21, 30, 0, 0);

  // 오늘 스케줄 시간이 지났다면 다음 날로 설정
  if (now >= nextSchedule) {
    nextSchedule.setDate(nextSchedule.getDate() + 1);
  }

  const diff = Math.max(0, nextSchedule - now);

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return [
    String(hours).padStart(2, '0'),
    String(minutes).padStart(2, '0'),
    String(seconds).padStart(2, '0'),
  ].join(':');
};

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-9 w-[68px] rounded-full bg-muted" />;
  }

  const isDark = resolvedTheme === 'dark';

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';

    // 브라우저가 View Transition API를 지원하면 배경 전환도 부드럽게 크로스페이드
    if (document.startViewTransition) {
      document.startViewTransition(() => {
        setTheme(nextTheme);
      });
    } else {
      setTheme(nextTheme);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? '라이트 모드로 변경' : '다크 모드로 변경'}
      aria-pressed={isDark}
      className={`
        group relative flex h-9 w-[68px] cursor-pointer items-center
        rounded-full border p-1
        transition-colors duration-500 ease-out
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
        ${
          isDark
            ? 'border-slate-700 bg-slate-800/90 shadow-inner'
            : 'border-amber-200/80 bg-amber-100/80 shadow-inner'
        }
      `}
    >
      <Sun
        className={`
          pointer-events-none absolute left-[10px] size-3.5
          transition-all duration-500 ease-out
          ${
            isDark
              ? 'scale-75 -rotate-45 opacity-30 text-slate-500'
              : 'scale-100 rotate-0 opacity-0'
          }
        `}
      />

      <Moon
        className={`
          pointer-events-none absolute right-[10px] size-3.5
          transition-all duration-500 ease-out
          ${
            isDark
              ? 'scale-100 rotate-0 opacity-0'
              : 'scale-75 rotate-45 opacity-40 text-amber-600/60'
          }
        `}
      />

      <span
        className={`
          relative z-10 flex size-7 items-center justify-center
          rounded-full shadow-md
          transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
          group-hover:scale-105 group-active:scale-95
          ${
            isDark
              ? 'translate-x-[30px] bg-slate-700 ring-1 ring-slate-600'
              : 'translate-x-0 bg-white ring-1 ring-amber-200/50'
          }
        `}
      >
        <Sun
          className={`
            absolute size-4 text-amber-500
            transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            ${
              isDark
                ? 'scale-0 rotate-90 opacity-0'
                : 'scale-100 rotate-0 opacity-100'
            }
          `}
        />

        <Moon
          className={`
            absolute size-4 text-indigo-300
            transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            ${
              isDark
                ? 'scale-100 rotate-0 opacity-100'
                : 'scale-0 -rotate-90 opacity-0'
            }
          `}
        />
      </span>
    </button>
  );
}

function ScheduleCountdown() {
  const [remainingTime, setRemainingTime] = useState(getRemainingTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingTime(getRemainingTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 남은 시간을 초 단위로 변환
  const [hours, minutes, seconds] = remainingTime.split(':').map(Number);
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;

  // 남은 시간에 따른 색상
  const countdownStyle =
    totalSeconds <= 15 * 60
      ? {
          wrapper: 'border-red-500/30 bg-red-500/10 dark:border-red-400/30 dark:bg-red-500/10',
          dot: 'bg-red-500 dark:bg-red-400',
          icon: 'text-red-600 dark:text-red-400',
          text: 'text-red-700 dark:text-red-300',
          ring: 'ring-red-500/20',
        }
      : totalSeconds <= 75 * 60
        ? {
            wrapper: 'border-orange-500/30 bg-orange-500/10 dark:border-orange-400/30 dark:bg-orange-500/10',
            dot: 'bg-orange-500 dark:bg-orange-400',
            icon: 'text-orange-600 dark:text-orange-400',
            text: 'text-orange-700 dark:text-orange-300',
            ring: 'ring-orange-500/20',
          }
        : {
            wrapper: 'border-blue-500/20 bg-blue-500/5 dark:border-blue-400/20 dark:bg-blue-500/10',
            dot: 'bg-blue-500 dark:bg-blue-400',
            icon: 'text-blue-600 dark:text-blue-400',
            text: 'text-blue-700 dark:text-blue-300',
            ring: 'ring-blue-500/15',
          };

  return (
    <div
      title="매일 21:30 실행 예정"
      className={`hidden items-center gap-2.5 rounded-full border px-3 py-1.5 transition-colors duration-500 sm:flex ${countdownStyle.wrapper}`}
    >
      <span className="relative flex size-2 shrink-0">
        <span
          className={`absolute inline-flex size-full animate-ping rounded-full opacity-75 ${countdownStyle.dot}`}
        />
        <span
          className={`relative inline-flex size-2 rounded-full ${countdownStyle.dot}`}
        />
      </span>

      <CalendarClock className={`size-3.5 shrink-0 ${countdownStyle.icon}`} />

      <span className="text-xs font-medium text-muted-foreground">
        다음 스케줄까지
      </span>

      <span
        className={`rounded bg-background/80 px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums tracking-tight ring-1 dark:bg-background/60 ${countdownStyle.text} ${countdownStyle.ring}`}
      >
        -{remainingTime}
      </span>

      <span className="hidden font-mono text-[11px] text-muted-foreground/80 xl:inline">
        21:30
      </span>
    </div>
  );
}

function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background px-5 transition-colors duration-300">
      {/* 왼쪽 영역 */}
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <Separator orientation="vertical" />

        <div className="text-sm text-muted-foreground">
          Scheduler Monitoring
        </div>
      </div>

      {/* 오른쪽 영역 */}
      <div className="flex items-center gap-4">
        <ScheduleCountdown />

        <ThemeToggle />

        {/* <Separator orientation="vertical" />

        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            관
          </div>
          <span className="text-sm font-medium">관리자</span>
        </div> */}
      </div>
    </header>
  );
}

export default Header;