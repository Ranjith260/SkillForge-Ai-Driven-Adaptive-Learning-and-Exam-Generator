import api from './apiClient';

export const coursesApi = {
  getPublished: (params = {}) =>
    api.get('/courses/public', { params }),

  getById: (id) =>
    api.get(`/courses/public/${id}`),

  create: (data) =>
    api.post('/courses', data),

  update: (id, data) =>
    api.put(`/courses/${id}`, data),

  delete: (id) =>
    api.delete(`/courses/${id}`),

  submitForReview: (id) =>
    api.post(`/courses/${id}/submit`),

  approve: (id) =>
    api.patch(`/courses/${id}/approve`),

  reject: (id) =>
    api.patch(`/courses/${id}/reject`),
};

export const enrollmentApi = {
  enroll: (courseId) =>
    api.post(`/enrollments/${courseId}`),

  getMyEnrollments: () =>
    api.get('/enrollments/my'),

  getProgress: (courseId) =>
    api.get(`/enrollments/${courseId}/progress`),
};

export const feedbackApi = {
  getCourseFeedback: (courseId) =>
    api.get(`/feedback/course/${courseId}`),

  submit: (courseId, rating, review) =>
    api.post(`/feedback/course/${courseId}`, { rating, review }),
};

export const adminApi = {
  getStudents: (params = {}) =>
    api.get('/admin/users', { params }),

  getInstructors: (params = {}) =>
    api.get('/admin/instructors', { params }),

  getPendingInstructors: () =>
    api.get('/admin/instructors/pending'),

  approveInstructor: (id) =>
    api.patch(`/admin/instructors/${id}/approve`),

  updateUserStatus: (id, status) =>
    api.patch(`/admin/users/${id}/status`, { status }),

  getLogs: (params = {}) =>
    api.get('/admin/logs', { params }),

  getStats: () =>
    api.get('/admin/stats'),
};
