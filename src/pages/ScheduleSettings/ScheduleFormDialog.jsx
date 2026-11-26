
import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Plus,
  Clock,
  Repeat,
  Timer,
  ShieldAlert,
  Server,
  CalendarDays,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import {
  Combobox,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox';

import {
  scheduleSchema,
  scheduleDefaultValues,
  ALL_SERVERS,
} from './scheduleSchema';

const serverOptions = [
  'PROD-DB-01',
  'PROD-DB-02',
  'APP-SERVER-01',
  'APP-SERVER-02',
];

const serverItems = [ALL_SERVERS, ...serverOptions];

const weekdays = [
  { value: 'MON', label: '월요일' },
  { value: 'TUE', label: '화요일' },
  { value: 'WED', label: '수요일' },
  { value: 'THU', label: '목요일' },
  { value: 'FRI', label: '금요일' },
  { value: 'SAT', label: '토요일' },
  { value: 'SUN', label: '일요일' },
];

const monthDays = Array.from({ length: 31 }, (_, index) => ({
  value: String(index + 1),
  label: `${index + 1}일`,
}));

const scheduleTypes = [
  { value: 'MONTHLY', label: '매달' },
  { value: 'WEEKLY', label: '매주' },
  { value: 'DAILY', label: '매일' },
];

const failurePolicies = [
  { value: 'SKIP', label: 'SKIP (다음 서버 진행)' },
  { value: 'STOP', label: 'STOP (전체 중단)' },
  { value: 'RETRY', label: 'RETRY (재시도)' },
];

const retryCounts = Array.from({ length: 10 }, (_, index) => ({
  value: String(index + 1),
  label: `${index + 1}회`,
}));

function ScheduleFormDialog({
  open,
  onOpenChange,
  onSubmit,
  initialValues,
}) {
  const serverAnchor = useComboboxAnchor();

  const {
    register,
    control,
    reset,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(scheduleSchema),
    defaultValues: scheduleDefaultValues,
  });

  const scheduleType = watch('scheduleType');
  const failurePolicy = watch('failurePolicy');

  // 모달 열릴 때 등록 또는 수정 데이터 설정
  useEffect(() => {
    if (open) {
      reset(
        initialValues
          ? {
              ...scheduleDefaultValues,
              ...initialValues,
              servers: [...initialValues.servers],
            }
          : scheduleDefaultValues
      );
    }
  }, [open, initialValues, reset]);

  const handleRegister = async (values) => {
    await onSubmit(values);
    onOpenChange(false);
  };

  const isEditing = Boolean(initialValues);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <form
          onSubmit={handleSubmit(handleRegister)}
          className="min-w-0"
        >
          <DialogHeader>
            <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              {isEditing ? (
                <CalendarDays className="size-5" />
              ) : (
                <Plus className="size-5" />
              )}
            </div>

            <DialogTitle>
              {isEditing ? '스케줄 설정 변경' : '스케줄 등록'}
            </DialogTitle>

            <DialogDescription>
              {isEditing
                ? '등록된 스케줄의 실행 일정과 실행 정책을 수정합니다.'
                : '자동 실행할 작업의 일정과 실행 정책을 설정합니다.'}
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-[65vh] space-y-5 overflow-y-auto px-1 py-6">

            {/* 스케줄 이름 */}
            <div className="space-y-2">
              <Label htmlFor="name">
                스케줄 이름 *
              </Label>

              <Input
                id="name"
                placeholder="예: DB Backup"
                {...register('name')}
              />

              {errors.name && (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* 실행 대상 서버 */}
            <div className="space-y-2">
              <Label>
                <Server className="mr-1 inline size-4" />
                실행 대상 서버 *
              </Label>

              <Controller
                name="servers"
                control={control}
                render={({ field }) => {
                  const selectedServers = field.value ?? [];

                  const isAllSelected =
                    selectedServers.includes(ALL_SERVERS);

                  const handleServerChange = (nextValues) => {
                    if (nextValues.includes(ALL_SERVERS)) {
                      field.onChange([ALL_SERVERS]);
                      return;
                    }

                    field.onChange(
                      nextValues.filter(
                        (value) => value !== ALL_SERVERS
                      )
                    );
                  };

                  return (
                    <Combobox
                      items={serverItems}
                      multiple
                      value={selectedServers}
                      onValueChange={handleServerChange}
                      itemToStringValue={(value) =>
                        value === ALL_SERVERS
                          ? '전체 서버'
                          : value
                      }
                    >
                      <ComboboxChips
                        ref={serverAnchor}
                        className="min-h-10 w-full min-w-0 flex-wrap"
                        aria-invalid={Boolean(errors.servers)}
                      >
                        <ComboboxValue>
                          {selectedServers.map((server) => (
                            <ComboboxChip key={server}>
                              {server === ALL_SERVERS
                                ? '전체 서버'
                                : server}
                            </ComboboxChip>
                          ))}
                        </ComboboxValue>

                        <ComboboxChipsInput
                          className="min-w-[120px] flex-1"
                          placeholder={
                            isAllSelected
                              ? '전체 서버가 선택되었습니다.'
                              : '서버 검색 및 선택'
                          }
                        />
                      </ComboboxChips>

                      <ComboboxContent
                        anchor={serverAnchor}
                        className="w-[var(--anchor-width)]"
                      >
                        <ComboboxEmpty>
                          검색 결과가 없습니다.
                        </ComboboxEmpty>

                        <ComboboxList>
                          {(item) => {
                            const isAllItem =
                              item === ALL_SERVERS;

                            return (
                              <ComboboxItem
                                key={item}
                                value={item}
                                disabled={
                                  isAllSelected && !isAllItem
                                }
                              >
                                {isAllItem
                                  ? '전체 서버'
                                  : item}
                              </ComboboxItem>
                            );
                          }}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                  );
                }}
              />

              <p className="text-xs text-muted-foreground">
                전체 서버를 선택하면 모든 서버에 스케줄이 적용됩니다.
                개별 서버는 여러 개 선택할 수 있습니다.
              </p>

              {errors.servers && (
                <p className="text-xs text-destructive">
                  {errors.servers.message}
                </p>
              )}
            </div>

            {/* 실행 일정 */}
            <div className="space-y-2">
              <Label>
                <CalendarDays className="mr-1 inline size-4" />
                실행 일정 *
              </Label>

              <div className="grid grid-cols-2 gap-2">

                {/* 실행 주기 */}
                <Controller
                  name="scheduleType"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue>
                          {scheduleTypes.find(
                            (item) => item.value === field.value
                          )?.label}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        {scheduleTypes.map((type) => (
                          <SelectItem
                            key={type.value}
                            value={type.value}
                          >
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />

                {/* 매달: 날짜 */}
                {scheduleType === 'MONTHLY' && (
                  <Controller
                    name="dayOfMonth"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue>
                            {monthDays.find(
                              (item) => item.value === field.value
                            )?.label}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                          {monthDays.map((day) => (
                            <SelectItem
                              key={day.value}
                              value={day.value}
                            >
                              {day.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                )}

                {/* 매주: 요일 */}
                {scheduleType === 'WEEKLY' && (
                  <Controller
                    name="dayOfWeek"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue>
                            {weekdays.find(
                              (item) => item.value === field.value
                            )?.label}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                          {weekdays.map((day) => (
                            <SelectItem
                              key={day.value}
                              value={day.value}
                            >
                              {day.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                )}

                {/* 매일: 시간 */}
                {scheduleType === 'DAILY' && (
                  <Input
                    type="time"
                    className="w-full"
                    {...register('executionTime')}
                  />
                )}
              </div>

              {scheduleType === 'MONTHLY' &&
                errors.dayOfMonth && (
                  <p className="text-xs text-destructive">
                    {errors.dayOfMonth.message}
                  </p>
                )}

              {scheduleType === 'WEEKLY' &&
                errors.dayOfWeek && (
                  <p className="text-xs text-destructive">
                    {errors.dayOfWeek.message}
                  </p>
                )}

              {scheduleType === 'DAILY' &&
                errors.executionTime && (
                  <p className="text-xs text-destructive">
                    {errors.executionTime.message}
                  </p>
                )}
            </div>

            {/* 반복 주기 */}
            <div className="space-y-2">
              <Label htmlFor="repeatMinutes">
                <Repeat className="mr-1 inline size-4" />
                반복 주기 (분) *
              </Label>

              <Input
                id="repeatMinutes"
                type="number"
                min="1"
                {...register('repeatMinutes')}
              />

              <p className="text-xs text-muted-foreground">
                예: 30분마다 실행하려면 30을 입력하세요.
              </p>

              {errors.repeatMinutes && (
                <p className="text-xs text-destructive">
                  {errors.repeatMinutes.message}
                </p>
              )}
            </div>

            {/* 서버 간 실행 간격 */}
            <div className="space-y-2">
              <Label htmlFor="serverIntervalSeconds">
                <Timer className="mr-1 inline size-4" />
                서버 간 실행 간격 (초) *
              </Label>

              <Input
                id="serverIntervalSeconds"
                type="number"
                min="0"
                {...register('serverIntervalSeconds')}
              />

              <p className="text-xs text-muted-foreground">
                다음 서버 작업을 시작하기 전 대기하는 시간입니다.
              </p>

              {errors.serverIntervalSeconds && (
                <p className="text-xs text-destructive">
                  {errors.serverIntervalSeconds.message}
                </p>
              )}
            </div>

            {/* 실패 시 정책 */}
            <div className="space-y-2">
              <Label>
                <ShieldAlert className="mr-1 inline size-4" />
                실패 시 정책 *
              </Label>

              <div className="grid grid-cols-2 gap-2">

                {/* 실패 정책 */}
                <Controller
                  name="failurePolicy"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue>
                          {failurePolicies.find(
                            (item) => item.value === field.value
                          )?.label}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        {failurePolicies.map((policy) => (
                          <SelectItem
                            key={policy.value}
                            value={policy.value}
                          >
                            {policy.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />

                {/* RETRY 선택 시 재시도 횟수 */}
                {failurePolicy === 'RETRY' && (
                  <Controller
                    name="retryCount"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={String(field.value)}
                        onValueChange={(value) =>
                          field.onChange(Number(value))
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue>
                            {retryCounts.find(
                              (item) =>
                                Number(item.value) === Number(field.value)
                            )?.label}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                          {retryCounts.map((count) => (
                            <SelectItem
                              key={count.value}
                              value={count.value}
                            >
                              {count.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                )}
              </div>

              {errors.failurePolicy && (
                <p className="text-xs text-destructive">
                  {errors.failurePolicy.message}
                </p>
              )}

              {failurePolicy === 'RETRY' &&
                errors.retryCount && (
                  <p className="text-xs text-destructive">
                    {errors.retryCount.message}
                  </p>
                )}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              취소
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
            >
              {isEditing ? '변경 사항 저장' : '스케줄 등록'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ScheduleFormDialog;
