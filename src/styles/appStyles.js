export const navStyles = {
    navbar: {
    display: 'flex',
    gap: '12px',
    padding: '16px 24px',
    backgroundColor: '#1e293b', // Peşəkar tünd panel fonu
    borderBottom: '1px solid #334155',
    },
    button: (isActive) => ({
    padding: '8px 16px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.2s ease',
    backgroundColor: isActive ? '#3b82f6' : '#334155',
    color: isActive ? '#ffffff' : '#94a3b8',
    }),
    mainContent: {
    backgroundColor: '#0f172a', // Qlobal fon rəngi (Enterprise Dark)
    minHeight: 'calc(100vh - 60px)',
    color: '#ffffff',
    }
};