// API 유틸리티 예시
// endpoint: /users
// 사용법: 각 함수 위에 endpoint 주석을 추가하세요.
// 아직예시임

const API_BASE_URL = import.meta.env.VITE_API_URL;

/**
 * endpoint: /users
 * 사용자 목록을 가져옵니다.
 */
export async function fetchUsers() {
  const res = await fetch(`${API_BASE_URL}/users`);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

/**
 * endpoint: /login
 * 로그인 요청
 */
export async function login(data: { username: string; password: string }) {
  const res = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Login failed");
  return res.json();
}

// 추가 API 함수 작성 시 아래와 같이 endpoint 주석을 달아주세요.
// /**
//  * endpoint: /example
//  * 설명
//  */
// export async function exampleApi() { ... }
