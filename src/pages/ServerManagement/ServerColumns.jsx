
import { Server } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export const serverColumns = [
  {
    accessorKey: 'name',
    header: '서버명',
    cell: ({ row }) => (
      <div className="flex items-center gap-2 font-medium">
        <div className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Server className="size-4" />
        </div>

        {row.original.name}
      </div>
    ),
  },
  {
    accessorKey: 'ip',
    header: 'IP 주소',
    cell: ({ row }) => (
      <span className="font-mono text-sm">
        {row.original.ip}
      </span>
    ),
    meta: {
      cellClassName: 'text-center',
    },
  },
  {
    accessorKey: 'type',
    header: '서버 유형',
    cell: ({ row }) => (
      <Badge variant="outline">
        {row.original.type}
      </Badge>
    ),
    meta: {
      cellClassName: 'text-center',
    },
  },
  {
    accessorKey: 'status',
    header: '상태',
    cell: ({ row }) => {
      const status = row.original.status;
      const isNormal = status === '정상';

      return (
        <Badge
          variant={isNormal ? 'secondary' : 'destructive'}
          className={
            isNormal
              ? 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 dark:text-emerald-400'
              : ''
          }
        >
          <span
            className={`mr-1.5 size-1.5 rounded-full ${
              isNormal ? 'bg-emerald-500' : 'bg-red-500'
            }`}
          />

          {status}
        </Badge>
      );
    },
    meta: {
      cellClassName: 'text-center',
    },
  },
  {
    id: 'actions',
    header: () => (
      <div className="text-center">관리</div>
    ),
    cell: ({ row, table }) => (
      <div className="text-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            table.options.meta?.onViewDetails?.(row.original)
          }
        >
          상세보기
        </Button>
      </div>
    ),
    meta: {
      cellClassName: 'text-center',
    },
  },
];
