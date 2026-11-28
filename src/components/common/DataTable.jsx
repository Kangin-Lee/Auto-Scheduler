
import { useRef, useState } from 'react';

import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable,
} from '@tanstack/react-table';

import {
    Search,
    GripVertical,
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
} from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

import {
    Table,
    TableHeader,
    TableBody,
    TableHead,
    TableRow,
    TableCell,
} from '@/components/ui/table';

function DataTable({
    columns,
    data,
    onReorder,
    onViewDetails,
    searchPlaceholder = '검색어를 입력하세요.',
    globalFilterFn,
    enableRowReorder = true,
}) {
    const [globalFilter, setGlobalFilter] = useState('');
    const [draggingId, setDraggingId] = useState(null);
    const [sorting, setSorting] = useState([]);

    const draggedRow = useRef(null);

    const table = useReactTable({
        data,
        columns,
        state: {
            globalFilter,
            sorting,
        },
        onGlobalFilterChange: setGlobalFilter,
        onSortingChange: setSorting,
        globalFilterFn,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        meta: {
            onViewDetails,
        },
    });

    // 드래그 시작
    const handleDragStart = (event, row) => {
        draggedRow.current = row.original;
        setDraggingId(row.id);

        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', row.id);
    };

    // 드래그 중
    const handleDragOver = (event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    };

    // 드롭
    const handleDrop = (event, targetRow) => {
        event.preventDefault();

        const source = draggedRow.current;
        const target = targetRow.original;

        if (!source || source === target) {
            return;
        }

        const sourceIndex = data.indexOf(source);
        const targetIndex = data.indexOf(target);

        if (sourceIndex === -1 || targetIndex === -1) {
            return;
        }

        const nextData = [...data];
        const [movedItem] = nextData.splice(sourceIndex, 1);

        nextData.splice(targetIndex, 0, movedItem);

        onReorder?.(nextData);

        draggedRow.current = null;
        setDraggingId(null);
    };

    // 드래그 종료
    const handleDragEnd = () => {
        draggedRow.current = null;
        setDraggingId(null);
    };

    const rows = table.getRowModel().rows;

    return (
        <Card>
            <CardContent className="p-5">

                {/* 검색 영역 */}
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />

                        <Input
                            placeholder={searchPlaceholder}
                            value={globalFilter ?? ''}
                            onChange={(event) => setGlobalFilter(event.target.value)}
                            className="pl-9"
                        />
                    </div>

                    <div className="text-sm text-muted-foreground">
                        전체{' '}
                        <span className="font-semibold text-foreground">
                            {rows.length}
                        </span>
                        건
                    </div>
                </div>

                {/* 테이블 */}
                <div className="overflow-hidden rounded-md border">
                    <div className="max-h-[560px] overflow-auto">
                        <Table>

                            {/* 테이블 헤더 */}
                            <TableHeader className="sticky top-0 z-10 bg-muted">
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <TableRow key={headerGroup.id}>

                                        {/* 순서 변경 컬럼 */}
                                        {enableRowReorder && (
                                            <TableHead className="w-12 text-center" />
                                        )}

                                        {headerGroup.headers.map((header) => {
                                            const sorted = header.column.getIsSorted();

                                            return (
                                                <TableHead
                                                    key={header.id}
                                                    className="h-11 whitespace-nowrap text-center"
                                                >
                                                    {header.isPlaceholder ? null : (
                                                        header.column.getCanSort() ? (
                                                            <button
                                                                type="button"
                                                                onClick={header.column.getToggleSortingHandler()}
                                                                className="inline-flex items-center justify-center gap-2 font-medium transition-colors hover:text-foreground"
                                                            >
                                                                {flexRender(
                                                                    header.column.columnDef.header,
                                                                    header.getContext(),
                                                                )}

                                                                {sorted === 'asc' ? (
                                                                    <ArrowUp className="size-3.5 text-primary" />
                                                                ) : sorted === 'desc' ? (
                                                                    <ArrowDown className="size-3.5 text-primary" />
                                                                ) : (
                                                                    <ArrowUpDown className="size-3.5 text-muted-foreground/50" />
                                                                )}
                                                            </button>
                                                        ) : (
                                                            flexRender(
                                                                header.column.columnDef.header,
                                                                header.getContext(),
                                                            )
                                                        )
                                                    )}
                                                </TableHead>
                                            );
                                        })}

                                    </TableRow>
                                ))}
                            </TableHeader>

                            {/* 테이블 본문 */}
                            <TableBody>
                                {rows.length > 0 ? (
                                    rows.map((row) => (
                                        <TableRow
                                            key={row.id}
                                            draggable={enableRowReorder}
                                            onDragStart={
                                                enableRowReorder
                                                    ? (event) => handleDragStart(event, row)
                                                    : undefined
                                            }
                                            onDragOver={
                                                enableRowReorder
                                                    ? handleDragOver
                                                    : undefined
                                            }
                                            onDrop={
                                                enableRowReorder
                                                    ? (event) => handleDrop(event, row)
                                                    : undefined
                                            }
                                            onDragEnd={
                                                enableRowReorder
                                                    ? handleDragEnd
                                                    : undefined
                                            }
                                            className={`
                                                h-14 transition-colors
                                                ${enableRowReorder ? 'cursor-grab active:cursor-grabbing' : ''}
                                                hover:bg-muted/50
                                                ${draggingId === row.id ? 'opacity-40 bg-muted' : ''}
                                            `}
                                        >

                                            {/* 순서 변경 버튼 */}
                                            {enableRowReorder && (
                                                <TableCell className="w-12 text-center">
                                                    <GripVertical className="mx-auto size-4 text-muted-foreground/50" />
                                                </TableCell>
                                            )}

                                            {/* 데이터 셀 */}
                                            {row.getVisibleCells().map((cell) => (
                                                <TableCell
                                                    key={cell.id}
                                                    className={`whitespace-nowrap ${
                                                        cell.column.columnDef.meta?.cellClassName ?? ''
                                                    }`}
                                                >
                                                    {flexRender(
                                                        cell.column.columnDef.cell,
                                                        cell.getContext(),
                                                    )}
                                                </TableCell>
                                            ))}

                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell
                                            colSpan={
                                                table.getVisibleLeafColumns().length +
                                                (enableRowReorder ? 1 : 0)
                                            }
                                            className="h-32 text-center text-muted-foreground"
                                        >
                                            <div className="flex flex-col items-center gap-2">
                                                <Search className="size-5 opacity-40" />
                                                검색 결과가 없습니다.
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>

                        </Table>
                    </div>
                </div>

                {/* 하단 안내 */}
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    {enableRowReorder ? (
                        <span>
                            <GripVertical className="mr-1 inline size-3.5" />
                            행을 드래그하여 순서를 변경할 수 있습니다.
                        </span>
                    ) : (
                        <span />
                    )}

                    <span>{rows.length}개 표시 중</span>
                </div>

            </CardContent>
        </Card>
    );
}

export default DataTable;
