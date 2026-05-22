// İlkin olaraq diaqramda görünəcək bazanı yaradırıq (məsələn, son 7 günün satışı)
export const getInitialChartData = () => {
    return [
    { label: 'Bazar ertəsi', value: 2400 },
    { label: 'Çərşənbə axşamı', value: 1398 },
    { label: 'Çərşənbə', value: 9800 },
    { label: 'Cümə axşamı', value: 3908 },
    { label: 'Cümə', value: 4800 },
    { label: 'Şənbə', value: 3800 },
    { label: 'Bazar', value: 4300 },
    ];
};

// Hər saniyə dəyişən canlı vidjet datası simulyasiyası
export const generateLiveMetrics = () => {
    return {
    totalSales: (Math.random() * 50000 + 10000).toFixed(2),
    activeUsers: Math.floor(Math.random() * 300 + 50),
    conversionRate: (Math.random() * 5 + 1).toFixed(2),
    recentOrder: {
        id: Math.floor(Math.random() * 9000 + 1000),
        amount: Math.floor(Math.random() * 500 + 20),
        time: new Date().toLocaleTimeString('az-AZ')
    }
    };
};