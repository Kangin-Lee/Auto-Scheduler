export const schedules = [
    {
        id: 'pc-reboot',
        name: 'PC 일괄 재부팅',
        frequency: '매일 22:00',
        server: '대상 PC 5대',
        totalRuns: 42,
        successCount: 39,
        failCount: 3,
        totalDuration: '3분 24초',
        lastRun: '2026-12-02 22:00:00',
    },
];

export const executionHistories = [
    {
        id: 1008,
        scheduleId: 'pc-reboot',
        task: 'PC 일괄 재부팅',
        server: '대상 PC 5대',
        start: '2026-12-02 22:00:00',
        duration: '42초',
        status: '실패',
        steps: [
            {
                id: 1,
                title: 'PC-001',
                description: '재부팅 명령 전달 및 재부팅 확인',
                duration: '8초',
                status: 'success',
                log: `[22:00:01] PC-001 연결 성공
[22:00:02] 재부팅 명령 전달
[22:00:05] 재부팅 응답 확인
[22:00:09] PC-001 재부팅 완료`,
            },
            {
                id: 2,
                title: 'PC-002',
                description: '재부팅 명령 전달 및 재부팅 확인',
                duration: '10초',
                status: 'success',
                log: `[22:00:09] PC-002 연결 성공
[22:00:10] 재부팅 명령 전달
[22:00:14] 재부팅 응답 확인
[22:00:19] PC-002 재부팅 완료`,
            },
            {
                id: 3,
                title: 'PC-003',
                description: '재부팅 명령 전달 실패',
                duration: '5초',
                status: 'error',
                log: `[22:00:19] PC-003 연결 시도
[22:00:21] 연결 시간 초과
[22:00:24] 재부팅 명령 전달 실패
ERROR: Connection timed out (192.168.0.103)`,
            },
            {
                id: 4,
                title: 'PC-004',
                description: '재부팅 명령 전달 및 재부팅 확인',
                duration: '9초',
                status: 'success',
                log: `[22:00:24] PC-004 연결 성공
[22:00:25] 재부팅 명령 전달
[22:00:29] 재부팅 응답 확인
[22:00:33] PC-004 재부팅 완료`,
            },
            {
                id: 5,
                title: 'PC-005',
                description: '재부팅 명령 전달 및 재부팅 확인',
                duration: '10초',
                status: 'success',
                log: `[22:00:33] PC-005 연결 성공
[22:00:34] 재부팅 명령 전달
[22:00:38] 재부팅 응답 확인
[22:00:42] PC-005 재부팅 완료`,
            },
        ],
    },
    {
        id: 1007,
        scheduleId: 'pc-reboot',
        task: 'PC 일괄 재부팅',
        server: '대상 PC 5대',
        start: '2026-12-01 22:00:00',
        duration: '39초',
        status: '성공',
        steps: [
            {
                id: 1,
                title: 'PC-001',
                description: '재부팅 완료',
                duration: '7초',
                status: 'success',
                log: `[22:00:01] PC-001 연결 성공
[22:00:02] 재부팅 명령 전달
[22:00:08] 재부팅 완료`,
            },
            {
                id: 2,
                title: 'PC-002',
                description: '재부팅 완료',
                duration: '8초',
                status: 'success',
                log: `[22:00:08] PC-002 연결 성공
[22:00:09] 재부팅 명령 전달
[22:00:16] 재부팅 완료`,
            },
            {
                id: 3,
                title: 'PC-003',
                description: '재부팅 완료',
                duration: '9초',
                status: 'success',
                log: `[22:00:16] PC-003 연결 성공
[22:00:17] 재부팅 명령 전달
[22:00:25] 재부팅 완료`,
            },
            {
                id: 4,
                title: 'PC-004',
                description: '재부팅 완료',
                duration: '7초',
                status: 'success',
                log: `[22:00:25] PC-004 연결 성공
[22:00:26] 재부팅 명령 전달
[22:00:32] 재부팅 완료`,
            },
            {
                id: 5,
                title: 'PC-005',
                description: '재부팅 완료',
                duration: '8초',
                status: 'success',
                log: `[22:00:32] PC-005 연결 성공
[22:00:33] 재부팅 명령 전달
[22:00:39] 재부팅 완료`,
            },
        ],
    },
];

export const getScheduleById = (id) =>
    schedules.find((schedule) => schedule.id === id);

export const getExecutionById = (id, scheduleId) =>
    executionHistories.find(
        (history) =>
            String(history.id) === String(id) &&
            history.scheduleId === scheduleId
    );

export const getHistoriesBySchedule = (scheduleId) =>
    executionHistories.filter(
        (history) => history.scheduleId === scheduleId
    );