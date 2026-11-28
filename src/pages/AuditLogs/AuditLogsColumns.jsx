
import { ShieldCheck } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

export const auditLogColumns = [
  {
    accessorKey: 'id',
    header: '로그 ID',
    cell: ({ row }) => (
      <span className="font-medium text-muted-foreground">
        #{row.original.id}
      </span>
    ),
    meta: {
      cellClassName: 'text-center',
    },
  },
  {
    accessorKey: 'user',
    header: '사용자',
    cell: ({ row }) => (
      <span className="font-medium">
        {row.original.user}
      </span>
    ),
    meta: {
      cellClassName: 'text-center',
    },
  },
  {
    accessorKey: 'action',
    header: '작업 유형',
    cell: ({ row }) => (
      <Badge variant="outline">
        <ShieldCheck className="mr-1 size-3" />
        {row.original.action}
      </Badge>
    ),
    meta: {
      cellClassName: 'text-center',
    },
  },
  {
    accessorKey: 'target',
    header: '대상',
    meta: {
      cellClassName: 'text-center',
    },
  },
  {
    accessorKey: 'ip',
    header: '접속 IP',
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
    accessorKey: 'time',
    header: '발생 시간',
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {row.original.time}
      </span>
    ),
    meta: {
      cellClassName: 'text-center',
    },
  },
];
