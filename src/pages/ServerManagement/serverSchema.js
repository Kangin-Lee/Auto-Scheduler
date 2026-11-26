
import { z } from 'zod';

const ipv4Regex =
    /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

export const serverSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, '서버명을 입력해 주세요.')
        .max(50, '서버명은 50자 이내로 입력해 주세요.'),

    ip: z.string().refine(
        (value) => {
            const parts = value.split('.');

            return (
                parts.length === 4 &&
                parts.every(
                    (part) =>
                        /^\d{1,3}$/.test(part) &&
                        Number(part) >= 0 &&
                        Number(part) <= 255
                )
            );
        },
        {
            message: '올바른 IPv4 주소를 입력해 주세요.',
        }
    ),

    type: z.enum(['Application', 'Database', 'Web']),
});

export const serverDefaultValues = {
    name: '',
    ip: '...',
    type: 'Application',
};
