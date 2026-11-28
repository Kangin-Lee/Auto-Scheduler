
import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/common/DataTable';
import { auditLogColumns } from './AuditLogsColumns';


const logs = [
  {
    id: 1,
    user: 'admin',
    action: '서버 등록',
    target: 'APP-SERVER-03',
    ip: '192.168.0.10',
    time: '2026-11-25 20:30:00',
  },
  {
    id: 2,
    user: 'manager',
    action: '스케줄 수정',
    target: 'DB Backup',
    ip: '192.168.0.11',
    time: '2026-11-25 19:20:00',
  },
  {
    id: 3,
    user: 'admin',
    action: '로그인',
    target: '시스템',
    ip: '192.168.0.10',
    time: '2026-11-25 18:10:00',
  },
  {
    id: 4,
    user: 'operator',
    action: '작업 실행',
    target: 'Data Sync',
    ip: '192.168.0.12',
    time: '2026-11-25 17:40:00',
  },
];

function AuditLogs() {
  return (
    <div>
      <PageHeader
        title="감사 로그"
        description="사용자의 시스템 접근 및 주요 변경 이력을 추적합니다."
      />

      <DataTable
        columns={auditLogColumns}
        data={logs}
        searchPlaceholder="사용자 또는 작업 내용 검색"
        globalFilterFn="includesString"
        enableRowReorder={false}
      />
    </div>
  );
}

export default AuditLogs;
