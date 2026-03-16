const BASE = '/api';

function getToken() {
  return window.localStorage.getItem('token');
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function jsonFetch(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...options.headers,
    },
    ...options,
  });

  const isJson = res.headers.get('content-type')?.includes('application/json');
  const body = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    const error = new Error(body?.message || 'Request failed');
    error.status = res.status;
    error.body = body;
    throw error;
  }
  return body;
}

export async function login(username, password) {
  return jsonFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export async function fetchSelf() {
  return jsonFetch('/students/me');
}

export async function fetchStudents() {
  return jsonFetch('/students');
}

export async function postMark(studentId, score) {
  return jsonFetch('/marks', {
    method: 'POST',
    body: JSON.stringify({ studentId, score }),
  });
}

export async function fetchMarks(studentId) {
  return jsonFetch(`/marks/${studentId}`);
}

export async function fetchSubjectToppers() {
  return jsonFetch('/stats/subject-highest');
}

export async function fetchOverallTopper() {
  return jsonFetch('/stats/overall-topper');
}

// ADMIN ENDPOINTS

export async function createStudent(data) {
  return jsonFetch('/students', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateStudent(id, data) {
  return jsonFetch(`/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteStudent(id) {
  return jsonFetch(`/students/${id}`, {
    method: 'DELETE',
  });
}

export async function fetchTeachers() {
  return jsonFetch('/teachers');
}

export async function createTeacher(data) {
  return jsonFetch('/teachers', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateTeacher(id, data) {
  return jsonFetch(`/teachers/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteTeacher(id) {
  return jsonFetch(`/teachers/${id}`, {
    method: 'DELETE',
  });
}

export function logout() {
  window.localStorage.removeItem('token');
  window.localStorage.removeItem('role');
}

export function saveAuth({ token, role }) {
  window.localStorage.setItem('token', token);
  window.localStorage.setItem('role', role);
}

export function getRole() {
  return window.localStorage.getItem('role');
}
