
import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Pencil, Server, Info } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import IPv4Input from '@/components/common/IPv4Input';

import {
  serverSchema,
  serverDefaultValues,
} from './serverSchema';

function ServerFormDialog({
  open,
  onOpenChange,
  onSubmit,
  server,
}) {
  const isEditMode = Boolean(server);

  const {
    control,
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(serverSchema),
    defaultValues: serverDefaultValues,
  });

  // 모달을 열 때 등록 또는 수정 데이터 설정
  useEffect(() => {
    if (open) {
      reset(
        server
          ? {
              name: server.name ?? '',
              ip: server.ip ?? '',
              type: server.type ?? 'Application',
            }
          : serverDefaultValues
      );
    }
  }, [open, server, reset]);

  const handleRegister = async (values) => {
    await onSubmit({
      ...values,
      status: server?.status ?? '정상',
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <form onSubmit={handleSubmit(handleRegister)}>
          <DialogHeader>
            <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              {isEditMode ? (
                <Info className="size-5" />
              ) : (
                <Plus className="size-5" />
              )}
            </div>

            <DialogTitle>
              {isEditMode ? '서버 정보' : '서버 등록'}
            </DialogTitle>

            <DialogDescription>
              {isEditMode
                ? '등록된 서버 정보를 확인 및 수정합니다.'
                : '모니터링할 서버 정보를 입력해 주세요.'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-6">
            {/* 서버 이름 */}
            <div className="space-y-2">
              <Label htmlFor="name">
                서버 이름 <span className="text-destructive">*</span>
              </Label>

              <Input
                id="name"
                placeholder="예: PROD-APP-01"
                {...register('name')}
              />

              {errors.name && (
                <p className="text-sm text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* IP 주소 */}
            <div className="space-y-2">
              <Label>
                IP 주소 <span className="text-destructive">*</span>
              </Label>

              <IPv4Input
                control={control}
                name="ip"
                error={errors.ip?.message}
              />
            </div>

            {/* 서버 유형 */}
            <div className="space-y-2">
              <Label>
                서버 유형 <span className="text-destructive">*</span>
              </Label>

              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="서버 유형 선택" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="Application">
                        Application
                      </SelectItem>
                      <SelectItem value="Database">
                        Database
                      </SelectItem>
                      <SelectItem value="Web">
                        Web
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.type && (
                <p className="text-sm text-destructive">
                  {errors.type.message}
                </p>
              )}
            </div>

            {/* 수정 모드에서만 상태 표시 */}
            {isEditMode && (
              <div className="space-y-2">
                <Label>현재 상태</Label>

                <div className="flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2.5">
                  <span
                    className={`size-2 rounded-full ${
                      server.status === '정상'
                        ? 'bg-emerald-500'
                        : 'bg-red-500'
                    }`}
                  />

                  <span className="text-sm font-medium">
                    {server.status}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground">
                  서버 상태는 모니터링 시스템에서 관리됩니다.
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              취소
            </Button>

            <Button type="submit" disabled={isSubmitting}>
              {isEditMode ? (
                <>
                  수정 완료
                </>
              ) : (
                <>
                  서버 등록
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ServerFormDialog;
