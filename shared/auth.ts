export interface LoginRequest {
  username: string;
  password: string;
  role: 'student' | 'teacher';
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    username: string;
    role: 'student' | 'teacher';
    name: string;
  };
}

export interface AuthError {
  message: string;
}