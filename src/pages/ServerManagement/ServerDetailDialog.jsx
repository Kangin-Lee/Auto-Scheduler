
import { Server, Network, Database, Globe } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

function ServerDetailDialog({
  open,
  onOpenChange,
  server,
}) {
  if (!server) return null;

  const isNormal = server.status === '정상';

  const serverTypeIcon = {
    Application: Server,
    Database: Database,
    Web: Globe,
  };

  const TypeIcon = serverTypeIcon[server.type] || Server;

  const details = [
    {
      label: '서버명',
      value: server.name,
      icon: Server,
    },
    {
      label: 'IP 주소',
      value: server.ip,
      icon: Network,
    },
    {
      label: '서버 유형',
      value: server.type,
      icon: TypeIcon,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Server className="size-5" />
          </div>

          <DialogTitle className="text-xl">
            서버 상세 정보
          </DialogTitle>

          <DialogDescription>
            등록된 서버의 상세 정보를 확인합니다.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-3">
          {/* 상태 */}
          <div className="flex items-center justify-between rounded-lg border bg-muted/30 p-4">
            <span className="text-sm text-muted-foreground">
              현재 상태
            </span>

            <Badge
              variant={isNormal ? 'secondary' : 'destructive'}
              className={
                isNormal
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : ''
              }
            >
              <span
                className={`mr-1.5 size-1.5 rounded-full ${
                  isNormal ? 'bg-emerald-500' : 'bg-red-500'
                }`}
              />
              {server.status}
            </Badge>
          </div>

          {/* 상세 정보 */}
          <div className="space-y-3">
            {details.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 border-b pb-3 last:border-0"
                >
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon className="size-4" />
                    {item.label}
                  </div>

                  <span className="text-sm font-medium">
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            닫기
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ServerDetailDialog;
