
import { useRef } from 'react';
import { Controller } from 'react-hook-form';

import { Input } from '@/components/ui/input';

function IPv4Input({ control, name = 'ip', error }) {
    const inputRefs = useRef([]);

    return (
        <Controller
            name={name}
            control={control}
            render={({ field }) => {
                const parts = (field.value || '').split('.');

                const handleChange = (index, value) => {
                    const numbers = value.replace(/\D/g, '').slice(0, 3);
                    const nextParts = [...parts];

                    nextParts[index] = numbers;

                    field.onChange(nextParts.join('.'));

                    // 3자리 입력 시 다음 칸으로 이동
                    if (numbers.length === 3 && index < 3) {
                        inputRefs.current[index + 1]?.focus();
                    }
                };

                const handleKeyDown = (event, index) => {
                    const input = event.currentTarget;
                    const cursorPosition = input.selectionStart;
                    const cursorEnd = input.selectionEnd;
                    const value = input.value;

                    // 왼쪽 방향키
                    if (
                        event.key === 'ArrowLeft' &&
                        cursorPosition === 0 &&
                        index > 0
                    ) {
                        event.preventDefault();

                        const previousInput = inputRefs.current[index - 1];

                        previousInput?.focus();
                        previousInput?.setSelectionRange(
                            previousInput.value.length,
                            previousInput.value.length
                        );
                    }

                    // 오른쪽 방향키
                    if (
                        event.key === 'ArrowRight' &&
                        cursorPosition === value.length &&
                        cursorEnd === cursorPosition &&
                        index < 3
                    ) {
                        event.preventDefault();

                        const nextInput = inputRefs.current[index + 1];

                        nextInput?.focus();
                        nextInput?.setSelectionRange(0, 0);
                    }

                    // 빈 칸에서 Backspace 입력 시 이전 칸으로 이동
                    if (
                        event.key === 'Backspace' &&
                        value.length === 0 &&
                        index > 0
                    ) {
                        event.preventDefault();

                        const previousInput = inputRefs.current[index - 1];

                        previousInput?.focus();
                        previousInput?.setSelectionRange(
                            previousInput.value.length,
                            previousInput.value.length
                        );
                    }

                    // 3자리 숫자 입력 시 다음 칸으로 이동
                    if (
                        /^\d$/.test(event.key) &&
                        value.length === 3 &&
                        cursorPosition === 3 &&
                        index < 3
                    ) {
                        event.preventDefault();

                        handleChange(index + 1, event.key);

                        const nextInput = inputRefs.current[index + 1];
                        nextInput?.focus();
                        nextInput?.setSelectionRange(1, 1);
                    }
                };

                return (
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            {parts.slice(0, 4).map((part, index) => (
                                <div
                                    key={index}
                                    className="flex min-w-0 flex-1 items-center gap-2"
                                >
                                    <Input
                                        ref={(element) => {
                                            inputRefs.current[index] = element;
                                        }}
                                        value={part || ''}
                                        onChange={(event) =>
                                            handleChange(index, event.target.value)
                                        }
                                        onKeyDown={(event) =>
                                            handleKeyDown(event, index)
                                        }
                                        onBlur={field.onBlur}
                                        inputMode="numeric"
                                        maxLength={3}
                                        placeholder="000"
                                        className="min-w-0 text-center font-mono"
                                        aria-label={`IP 주소 ${index + 1}번째 구간`}
                                    />

                                    {index < 3 && (
                                        <span className="font-semibold text-muted-foreground">
                                            .
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>

                        {error && (
                            <p className="text-sm text-destructive">
                                {error}
                            </p>
                        )}
                    </div>
                );
            }}
        />
    );
}

export default IPv4Input;
