import { Search, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/layout/PageHeader';

const logs = [
  { id: 1, user: 'admin', action: '서버 등록', target: 'APP-SERVER-03', ip: '192.168.0.10', time: '2026-11-25 20:30:00' },
  { id: 2, user: 'manager', action: '스케줄 수정', target: 'DB Backup', ip: '192.168.0.11', time: '2026-11-25 19:20:00' },
  { id: 3, user: 'admin', action: '로그인', target: '시스템', ip: '192.168.0.10', time: '2026-11-25 18:10:00' },
  { id: 4, user: 'operator', action: '작업 실행', target: 'Data Sync', ip: '192.168.0.12', time: '2026-11-25 17:40:00' },
];

function AuditLogs() {
  return (
    <div>
      <PageHeader
        title="감사 로그"
        description="사용자의 시스템 접근 및 주요 변경 이력을 추적합니다."
      />

      <Card>
        <CardContent className="p-5">
          <div className="mb-5 flex flex-wrap gap-2">
            <Input placeholder="사용자 또는 작업 내용 검색" className="max-w-sm" />
            <Button variant="outline">
              <Search size={16} />
              검색
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="p-3">로그 ID</th>
                  <th className="p-3">사용자</th>
                  <th className="p-3">작업 유형</th>
                  <th className="p-3">대상</th>
                  <th className="p-3">접속 IP</th>
                  <th className="p-3">발생 시간</th>
                </tr>
              </thead>

              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} className="border-b last:border-0">
                    <td className="p-3 text-muted-foreground">#{log.id}</td>
                    <td className="p-3 font-medium">{log.user}</td>
                    <td className="p-3">
                      <Badge variant="outline">
                        <ShieldCheck size={12} className="mr-1" />
                        {log.action}
                      </Badge>
                    </td>
                    <td className="p-3">{log.target}</td>
                    <td className="p-3">{log.ip}</td>
                    <td className="p-3">{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default AuditLogs;