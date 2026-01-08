const API_URL = 'http://localhost:3000';

export const api = {
    // Users
    createUser: async (userData: any) => {
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });
        if (!response.ok) throw new Error('Error al crear usuario');
        return response.json();
    },

    getUsers: async () => {
        const response = await fetch(`${API_URL}/users`);
        if (!response.ok) throw new Error('Error al obtener usuarios');
        return response.json();
    },

    // Sedes
    createSede: async (sedeData: any) => {
        const response = await fetch(`${API_URL}/sedes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(sedeData),
        });
        if (!response.ok) throw new Error('Error al crear sede');
        return response.json();
    },

    getSedes: async () => {
        const response = await fetch(`${API_URL}/sedes`);
        if (!response.ok) throw new Error('Error al obtener sedes');
        return response.json();
    },

    updateSede: async (id: number, sedeData: any) => {
        const response = await fetch(`${API_URL}/sedes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(sedeData),
        });
        if (!response.ok) throw new Error('Error al actualizar sede');
        return response.json();
    },

    // Stats
    getDashboardStats: async () => {
        const response = await fetch(`${API_URL}/attendance/stats`);
        if (!response.ok) throw new Error('Error al obtener estadísticas');
        return response.json();
    },

    getTodayStatusAll: async () => {
        const response = await fetch(`${API_URL}/attendance/today-statuses`);
        if (!response.ok) throw new Error('Error al obtener estados');
        return response.json();
    },

    getUserById: async (id: number) => {
        const response = await fetch(`${API_URL}/users/${id}`);
        if (!response.ok) throw new Error('Error al obtener usuario');
        return response.json();
    },

    getAttendanceHistory: async (idUsuario: number) => {
        const response = await fetch(`${API_URL}/attendance/history/${idUsuario}`);
        if (!response.ok) throw new Error('Error al obtener historial');
        return response.json();
    }
};
