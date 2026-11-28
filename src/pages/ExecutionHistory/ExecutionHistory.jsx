
import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/common/DataTable';
import DataExport from '@/components/common/DataExport';

import { ExecutionHistoryColumns } from './ExcutionHistoryColumns';

const histories = [
    { id: 1005, task: 'DB Backup', server: 'PROD-DB-01', start: '2026-11-25 20:30:00', duration: '12초', status: '성공' },
    { id: 1004, task: 'Log Cleanup', server: 'APP-SERVER-01', start: '2026-11-25 20:15:00', duration: '5초', status: '성공' },
    { id: 1003, task: 'Data Sync', server: 'PROD-DB-02', start: '2026-11-25 20:00:00', duration: '45초', status: '실패' },
    { id: 1002, task: 'Health Check', server: 'APP-SERVER-02', start: '2026-11-25 19:45:00', duration: '3초', status: '성공' },
];

// 다운로드용 데이터
const exportData = histories.map((item) => ({
    '실행 ID': `#${item.id}`,
    '작업명': item.task,
    '서버': item.server,
    '실행 시간': item.start,
    '소요 시간': item.duration,
    '결과': item.status,
}));

function ExecutionHistory() {
    return (
        <div>
            <PageHeader
                title="실행 이력"
                description="스케줄 작업의 실행 결과와 상세 정보를 확인합니다."
                actions={
                    <DataExport
                        data={exportData}
                        fileName="실행이력"
                        sheetName="실행 이력"
                    />
                }
            />

            <DataTable
                columns={ExecutionHistoryColumns}
                data={histories}
                searchPlaceholder="작업명 또는 서버명 검색"
                globalFilterFn="includesString"
                enableRowReorder={false}
            />
        </div>
    );
}

export default ExecutionHistory;
