import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export const ExecutionHistoryColumns = [
    {
        accessorKey: 'id',
        header: '실행 ID',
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
        accessorKey: 'task',
        header: '작업명',
        cell: ({ getValue }) => (
            <span className="font-medium">
                {getValue()}
            </span>
        ),
        meta: {
            cellClassName: 'text-center',
        },
    },
    {
        accessorKey: 'server',
        header: '실행 대상',
        meta: {
            cellClassName: 'text-center',
        },
    },
    {
        accessorKey: 'start',
        header: '실행 시간',
        meta: {
            cellClassName: 'text-center',
        },
    },
    {
        accessorKey: 'duration',
        header: '소요 시간',
        meta: {
            cellClassName: 'text-center',
        },
    },
    {
        accessorKey: 'status',
        header: '결과',
        cell: ({ getValue }) => {
            const status = getValue();

            return (
                <Badge
                    variant="outline"
                    className={
                        status === '성공'
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                    }
                >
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
        header: '상세',
        enableSorting: false,
        cell: ({ row, table }) => (
            <Button
                size="sm"
                onClick={() =>
                    table.options.meta?.onViewDetails?.(row.original)
                }
            >
                상세보기
            </Button>
        ),
        meta: {
            cellClassName: 'text-center',
        },
    },
];