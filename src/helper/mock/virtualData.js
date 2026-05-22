// Verilənlər bazasını simulyasiya edən funksiya
export const generateMockData = (count, startId = 0) => {
    return Array.from({ length: count }, (_, index) => {
    const currentId = startId + index;
    return {
        id: currentId,
        title: `Analitika Məlumatı #${currentId + 1}`,
        value: Math.floor(Math.random() * 10000) + 500,
        status: currentId % 3 === 0 ? 'Uğurlu' : currentId % 3 === 1 ? 'Gözləmədə' : 'Gecikən',
        date: new Date().toLocaleDateString('az-AZ')
    };
    });
};