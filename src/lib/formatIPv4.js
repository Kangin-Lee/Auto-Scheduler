export const formatIPv4 = (value) => {
    // 숫자만 추출
    const digits = value.replace(/\D/g, '').slice(0, 12);

    // 3자리씩 나눠서 점 추가
    const parts = digits.match(/.{1,3}/g) || [];

    return parts.join('.');
};