const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const getAuthHeaders = () => {
  const token = sessionStorage.getItem('lb_admin_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export async function fetchSiteSettings() {
  const res = await fetch(`${API_BASE}/public/settings`);
  if (!res.ok) return { showWhiteLabel: false };
  return res.json();
}

export async function toggleWhiteLabelSetting() {
  const res = await fetch(`${API_BASE}/admin/settings/white-label`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to update setting');
  return res.json();
}

export async function fetchPublicProjects() {
  const res = await fetch(`${API_BASE}/public/projects`);
  if (!res.ok) throw new Error('Failed to fetch projects');
  return res.json();
}

export async function submitPublicReview(payload) {
  const res = await fetch(`${API_BASE}/public/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to submit review');
  return res.json();
}

export async function submitPublicInquiry(payload) {
  const res = await fetch(`${API_BASE}/public/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to send inquiry');
  return res.json();
}

export async function loginAdmin(username, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error('Invalid username or password');
  return res.json();
}

export async function fetchAdminReviews() {
  const res = await fetch(`${API_BASE}/admin/reviews`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Unauthorized');
  return res.json();
}

export async function toggleReviewApproval(id) {
  const res = await fetch(`${API_BASE}/admin/reviews/${id}/toggle`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to toggle review');
  return res.json();
}

export async function deleteAdminReview(id) {
  const res = await fetch(`${API_BASE}/admin/reviews/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete review');
}

export async function fetchAdminInquiries() {
  const res = await fetch(`${API_BASE}/admin/inquiries`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Unauthorized');
  return res.json();
}

export async function updateInquiryStatus(id, status) {
  const res = await fetch(`${API_BASE}/admin/inquiries/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update status');
  return res.json();
}

export async function deleteAdminInquiry(id) {
  const res = await fetch(`${API_BASE}/admin/inquiries/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete inquiry');
}

export async function saveAdminProject(project) {
  const res = await fetch(`${API_BASE}/admin/projects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(project),
  });
  if (!res.ok) throw new Error('Failed to save project');
  return res.json();
}

export async function deleteAdminProject(id) {
  const res = await fetch(`${API_BASE}/admin/projects/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete project');
}