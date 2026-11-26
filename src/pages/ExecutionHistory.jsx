import { Search, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/layout/PageHeader';

const histories = [
  { id: 1005, task: 'DB Backup', server: 'PROD-DB-01', start: '2026-11-25 20:30:00', duration: '12초', status: '성공' },
  { id: 1004, task: 'Log Cleanup', server: 'APP-SERVER-01', start: '2026-11-25 20:15:00', duration: '5초', status: '성공' },
  { id: 1003, task: 'Data Sync', server: 'PROD-DB-02', start: '2026-11-25 20:00:00', duration: '45초', status: '실패' },
  { id: 1002, task: 'Health Check', server: 'APP-SERVER-02', start: '2026-11-25 19:45:00', duration: '3초', status: '성공' },
];

function ExecutionHistory() {
  return (
    <div>
      <PageHeader
        title="실행 이력"
        description="스케줄 작업의 실행 결과와 상세 정보를 확인합니다."
        actions={
          <Button variant="outline">
            <Download size={16} />
            내보내기
          </Button>
        }
      />

      <Card>
        <CardContent className="p-5">
          <div className="mb-5 flex flex-wrap gap-2">
            <Input placeholder="작업명 또는 서버명 검색" className="max-w-sm" />
            <Button variant="outline">
              <Search size={16} />
              검색
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="p-3">실행 ID</th>
                  <th className="p-3">작업명</th>
                  <th className="p-3">서버</th>
                  <th className="p-3">실행 시간</th>
                  <th className="p-3">소요 시간</th>
                  <th className="p-3">결과</th>
                  <th className="p-3">상세</th>
                </tr>
              </thead>

              <tbody>
                {histories.map((item) => (
                  <tr key={item.id} className="border-b last:border-0">
                    <td className="p-3 text-muted-foreground">#{item.id}</td>
                    <td className="p-3 font-medium">{item.task}</td>
                    <td className="p-3">{item.server}</td>
                    <td className="p-3">{item.start}</td>
                    <td className="p-3">{item.duration}</td>
                    <td className="p-3">
                      <Badge variant={item.status === '성공' ? 'secondary' : 'destructive'}>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Button variant="ghost" size="sm">상세보기</Button>
                    </td>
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

export default ExecutionHistory;