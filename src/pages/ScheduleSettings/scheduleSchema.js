
import { z } from 'zod';

export const ALL_SERVERS = '__ALL_SERVERS__';

export const scheduleSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, '스케줄 이름을 입력해 주세요.')
      .max(30, '스케줄 이름은 30자 이하로 입력해 주세요.'),

    servers: z
      .array(z.string())
      .min(1, '실행 대상 서버를 하나 이상 선택해 주세요.'),

    // 실행 주기
    scheduleType: z.enum(['MONTHLY', 'WEEKLY', 'DAILY'], {
      message: '실행 주기를 선택해 주세요.',
    }),

    // 매달 실행 날짜
    dayOfMonth: z.string(),

    // 매주 실행 요일
    dayOfWeek: z.string(),

    // 매일 실행 시간
    executionTime: z.string(),

    // 반복 주기
    repeatMinutes: z.coerce
      .number()
      .int('반복 주기는 정수로 입력해 주세요.')
      .min(1, '반복 주기는 최소 1분 이상이어야 합니다.'),

    // 서버 간 실행 간격
    serverIntervalSeconds: z.coerce
      .number()
      .int('실행 간격은 정수로 입력해 주세요.')
      .min(0, '실행 간격은 0초 이상이어야 합니다.'),

    // 실패 정책
    failurePolicy: z.enum(['SKIP', 'STOP', 'RETRY'], {
      message: '실패 정책을 선택해 주세요.',
    }),

    // 재시도 횟수
    retryCount: z.coerce
      .number()
      .int('재시도 횟수는 정수로 입력해 주세요.')
      .min(1, '최소 1회 이상 설정해 주세요.')
      .max(10, '최대 10회까지 설정할 수 있습니다.'),
  })
  .superRefine((data, ctx) => {
    if (data.scheduleType === 'MONTHLY' && !data.dayOfMonth) {
      ctx.addIssue({
        code: 'custom',
        path: ['dayOfMonth'],
        message: '실행 날짜를 선택해 주세요.',
      });
    }

    if (data.scheduleType === 'WEEKLY' && !data.dayOfWeek) {
      ctx.addIssue({
        code: 'custom',
        path: ['dayOfWeek'],
        message: '실행 요일을 선택해 주세요.',
      });
    }

    if (
      data.scheduleType === 'DAILY' &&
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(data.executionTime)
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['executionTime'],
        message: '실행 시간을 선택해 주세요.',
      });
    }
  });

export const scheduleDefaultValues = {
  name: '',
  servers: [],

  scheduleType: 'DAILY',
  dayOfMonth: '1',
  dayOfWeek: 'MON',
  executionTime: '09:00',

  repeatMinutes: 60,
  serverIntervalSeconds: 10,

  failurePolicy: 'SKIP',
  retryCount: 3,
};
