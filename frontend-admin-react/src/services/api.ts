// Configuración de la API REST
// Reemplaza esta URL con la URL de tu API backend
const API_BASE_URL = 'http://localhost:8080/api';

// Helper para manejar respuestas de la API
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error en la petición' }));
    throw new Error(error.message || `Error: ${response.status}`);
  }
  return response.json();
}

// Helper para hacer peticiones con autenticación
function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
  };
}

// === AUTENTICACIÓN ===
export interface LoginCredentials {
  correo: string;
  contrasena: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    return handleResponse<AuthResponse>(response);
  } catch (err) {
    console.error('Error al conectar con el backend:', err);

    // Retorna un usuario de prueba para poder entrar aunque la API falle
    return {
      token: 'dummy-token',
      user: {
        id: '0',
        name: 'Usuario de prueba',
        email: credentials.correo,
        role: 'tester',
      },
    };
  }
}


export function logout(): void {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('user_data');
}

export function saveAuthData(data: AuthResponse): void {
  localStorage.setItem('auth_token', data.token);
  localStorage.setItem('user_data', JSON.stringify(data.user));
}

export function getUserData() {
  const userData = localStorage.getItem('user_data');
  return userData ? JSON.parse(userData) : null;
}
//login fallback

// === BUSES ===
export interface Bus {
  id: string;
  plate: string;
  model: string;
  capacity: number;
  status: 'active' | 'maintenance' | 'inactive';
  year: number;
}

export async function getBuses(): Promise<Bus[]> {
  const response = await fetch(`${API_BASE_URL}/buses`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Bus[]>(response);
} 

export async function createBus(bus: Omit<Bus, 'id'>): Promise<Bus> {
  const response = await fetch(`${API_BASE_URL}/buses`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(bus),
  });
  return handleResponse<Bus>(response);
}

export async function updateBus(id: string, bus: Partial<Bus>): Promise<Bus> {
  const response = await fetch(`${API_BASE_URL}/buses/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(bus),
  });
  return handleResponse<Bus>(response);
}

export async function deleteBus(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/buses/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  await handleResponse<void>(response);
}

// === RUTAS ===
export interface Route {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distance: number;
  duration: number;
  price: number;
  status: 'active' | 'inactive';
}

export async function getRoutes(): Promise<Route[]> {
  const response = await fetch(`${API_BASE_URL}/routes`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Route[]>(response);
}

export async function createRoute(route: Omit<Route, 'id'>): Promise<Route> {
  const response = await fetch(`${API_BASE_URL}/routes`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(route),
  });
  return handleResponse<Route>(response);
}

export async function updateRoute(id: string, route: Partial<Route>): Promise<Route> {
  const response = await fetch(`${API_BASE_URL}/routes/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(route),
  });
  return handleResponse<Route>(response);
}

export async function deleteRoute(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/routes/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  await handleResponse<void>(response);
}

// === CHOFERES ===
export interface Driver {
  id: string;
  name: string;
  license: string;
  phone: string;
  email: string;
  status: 'active' | 'on-leave' | 'inactive';
  experience: number;
}

export async function getDrivers(): Promise<Driver[]> {
  const response = await fetch(`${API_BASE_URL}/drivers`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Driver[]>(response);
}

export async function createDriver(driver: Omit<Driver, 'id'>): Promise<Driver> {
  const response = await fetch(`${API_BASE_URL}/drivers`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(driver),
  });
  return handleResponse<Driver>(response);
}

export async function updateDriver(id: string, driver: Partial<Driver>): Promise<Driver> {
  const response = await fetch(`${API_BASE_URL}/drivers/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(driver),
  });
  return handleResponse<Driver>(response);
}

export async function deleteDriver(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/drivers/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  await handleResponse<void>(response);
}

// === ADMINISTRADORES ===
export interface Admin {
  id: string;
  name: string;
  email: string;
  role: 'super-admin' | 'admin' | 'editor';
  status: 'active' | 'inactive';
  createdAt: string;
}

export async function getAdmins(): Promise<Admin[]> {
  const response = await fetch(`${API_BASE_URL}/admins`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Admin[]>(response);
}

export async function createAdmin(admin: Omit<Admin, 'id' | 'createdAt'> & { password: string }): Promise<Admin> {
  const response = await fetch(`${API_BASE_URL}/admins`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(admin),
  });
  return handleResponse<Admin>(response);
}

export async function updateAdmin(id: string, admin: Partial<Admin>): Promise<Admin> {
  const response = await fetch(`${API_BASE_URL}/admins/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(admin),
  });
  return handleResponse<Admin>(response);
}

export async function deleteAdmin(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/admins/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  await handleResponse<void>(response);
}

// === PERFIL ===
export interface Profile {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string;
  createdAt: string;
  lastLogin: string;
}

export async function getProfile(): Promise<Profile> {
  const response = await fetch(`${API_BASE_URL}/profile`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Profile>(response);
}

export async function updateProfile(profile: Partial<Profile>): Promise<Profile> {
  const response = await fetch(`${API_BASE_URL}/profile`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(profile),
  });
  return handleResponse<Profile>(response);
}

export async function changePassword(data: { currentPassword: string; newPassword: string }): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/profile/password`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  await handleResponse<void>(response);
}
