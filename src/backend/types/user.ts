export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "Administrador" | "Gestor" | "Funcionário";
  cargo: string;
  department: string;
  status: "Ativo" | "Pendente";
  companyId: string;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
  refreshToken?: string;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  role: string;
  cargo: string;
  department: string;
  status: string;
  companyId: string;
  createdAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  companyName: string;
  ownerName: string;
  email: string;
  password: string;
  sector?: string;
  size?: string;
  country?: string;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
  user: UserResponse;
}
