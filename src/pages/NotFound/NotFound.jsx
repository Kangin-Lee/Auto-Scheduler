
import { useNavigate } from 'react-router';
import { ArrowLeft, Home } from 'lucide-react';

import { Button } from '@/components/ui/button';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center overflow-hidden px-4 py-12 text-center">

      {/* 중앙 배경 글로우 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[43%] -z-10 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.07] blur-[100px] dark:bg-blue-500/[0.12]"
      />

      {/* 404 타이포그래피 */}
      <div className="relative">
        <p
          aria-hidden="true"
          className="
            select-none font-mono
            text-[clamp(11rem,28vw,18rem)]
            font-black leading-[0.8]
            tracking-[-0.09em]
            text-transparent
            bg-clip-text
            bg-gradient-to-b
            from-blue-500
            via-blue-500/90
            to-indigo-500/40
            drop-shadow-[0_8px_35px_rgba(59,130,246,0.12)]
          "
        >
          404
        </p>
      </div>

      {/* 안내 문구 */}
      <div className="mt-10 max-w-lg space-y-3">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          페이지를 찾을 수 없습니다
        </h1>

        <p className="text-sm leading-7 text-muted-foreground sm:text-base">
          입력하신 주소가 변경되었거나 존재하지 않는 페이지입니다.
          <br />
          경로를 확인하신 뒤 다시 시도해 주세요.
        </p>
      </div>

      {/* 액션 버튼 */}
      <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => navigate(-1)}
          className="h-11 gap-2 px-6 transition-all duration-200 hover:-translate-y-0.5"
        >
          <ArrowLeft className="size-4" />
          이전 페이지
        </Button>

        <Button
          type="button"
          size="lg"
          onClick={() => navigate('/', { replace: true })}
          className="h-11 gap-2 px-6 shadow-md shadow-primary/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20"
        >
          <Home className="size-4" />
          대시보드로 이동
        </Button>
      </div>

    </div>
  );
}

export default NotFound;
