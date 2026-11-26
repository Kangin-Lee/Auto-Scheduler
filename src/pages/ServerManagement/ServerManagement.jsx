
import { useState } from 'react';
import { Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import PageHeader from '@/components/layout/PageHeader';
import DataTable from '@/components/common/DataTable';

import ServerFormDialog from './ServerFormDialog';
import { serverColumns } from './ServerColumns';

// 초기 서버 데이터
const initialServers = [
  {
    name: 'PROD-DB-01',
    ip: '192.168.0.101',
    type: 'Database',
    status: '정상',
  },
  {
    name: 'PROD-DB-02',
    ip: '192.168.0.102',
    type: 'Database',
    status: '정상',
  },
  {
    name: 'APP-SERVER-01',
    ip: '192.168.0.201',
    type: 'Application',
    status: '정상',
  },
  {
    name: 'APP-SERVER-02',
    ip: '192.168.0.202',
    type: 'Application',
    status: '오류',
  },
];

function ServerManagement() {
  const [servers, setServers] = useState(initialServers);

  // 등록 및 수정 모달 상태
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);

  // 수정할 서버 정보
  const [selectedServer, setSelectedServer] = useState(null);

  // 신규 서버 등록 모달 열기
  const handleOpenRegister = () => {
    setSelectedServer(null);
    setIsFormDialogOpen(true);
  };

  // 서버 상세보기 및 수정 모달 열기
  const handleOpenEdit = (server) => {
    setSelectedServer(server);
    setIsFormDialogOpen(true);
  };

  // 서버 등록 및 수정 처리
  const handleSaveServer = async (values) => {
    if (selectedServer) {
      // 수정: 기존 서버 데이터 갱신
      setServers((prev) =>
        prev.map((server) =>
          server === selectedServer
            ? {
              ...server,
              ...values,
            }
            : server
        )
      );
    } else {
      // 등록: 신규 서버 추가
      setServers((prev) => [
        ...prev,
        {
          ...values,
          status: '정상',
        },
      ]);
    }
  };

  // 모달 닫기
  const handleDialogOpenChange = (open) => {
    setIsFormDialogOpen(open);
  };

  // 서버 검색
  const globalFilterFn = (row, columnId, filterValue) => {
    const searchValue = filterValue.toLowerCase();

    return (
      row.original.name.toLowerCase().includes(searchValue) ||
      row.original.ip.toLowerCase().includes(searchValue) ||
      row.original.type.toLowerCase().includes(searchValue)
    );
  };

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <PageHeader
        title="서버 관리"
        description="모니터링 대상 서버를 등록하고 관리합니다."
        actions={
          <Button onClick={handleOpenRegister}>
            <Plus className=" size-4" />
            서버 등록
          </Button>
        }
      />

      {/* 서버 목록 */}
      <DataTable
        columns={serverColumns}
        data={servers}
        onReorder={setServers}
        onViewDetails={handleOpenEdit}
        searchPlaceholder="서버 이름 또는 IP 주소 검색..."
        globalFilterFn={globalFilterFn}
      />

      {/* 서버 등록 및 수정 공용 모달 */}
      <ServerFormDialog
        open={isFormDialogOpen}
        onOpenChange={handleDialogOpenChange}
        onSubmit={handleSaveServer}
        server={selectedServer}
      />
    </div>
  );
}

export default ServerManagement;
