// API 관련 타입 정의 파일
// 아직 예시임

export interface User {
  id: number;
  username: string;
  email: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

// 필요한 타입을 여기에 추가하세요.
