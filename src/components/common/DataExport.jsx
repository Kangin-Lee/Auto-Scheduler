
import { FileSpreadsheet, FileText } from 'lucide-react';
import * as XLSX from 'xlsx';

import { Button } from '@/components/ui/button';

function DataExport({
    data,
    fileName = '데이터',
    sheetName = '데이터',
}) {
    // 파일명 생성
    const getFileName = (extension) => {
        const date = new Date().toLocaleDateString('sv-SE');
        return `${fileName}_${date}.${extension}`;
    };

    // Excel 다운로드
    const handleExcelDownload = () => {
        if (!data?.length) return;

        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();

        worksheet['!cols'] = Object.keys(data[0]).map((key) => ({
            wch: Math.max(
                key.length * 2,
                ...data.map((row) => String(row[key] ?? '').length * 2),
                12
            ),
        }));

        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        XLSX.writeFile(workbook, getFileName('xlsx'));
    };

    // CSV 다운로드
    const handleCsvDownload = () => {
        if (!data?.length) return;

        const headers = Object.keys(data[0]);

        const csvContent = [
            headers.join(','),
            ...data.map((row) =>
                headers
                    .map((header) => {
                        const value = String(row[header] ?? '');
                        return `"${value.replace(/"/g, '""')}"`;
                    })
                    .join(',')
            ),
        ].join('\r\n');

        const blob = new Blob(['\uFEFF' + csvContent], {
            type: 'text/csv;charset=utf-8;',
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = getFileName('csv');
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex items-center gap-2">
            <Button
                variant="outline"
                onClick={handleExcelDownload}
                disabled={!data?.length}
            >
                <FileSpreadsheet className="size-4 text-emerald-600" />
                Excel 다운로드
            </Button>

            <Button
                variant="outline"
                onClick={handleCsvDownload}
                disabled={!data?.length}
            >
                <FileText className="size-4 text-blue-600" />
                CSV 다운로드
            </Button>
        </div>
    );
}

export default DataExport;
