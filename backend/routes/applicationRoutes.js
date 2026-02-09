const express = require('express');
const router = express.Router();
const {
  submitApplication,
  getMyApplications,
  getApplication,
  updateApplication,
  getAllApplications,
  updateApplicationStatus,
  deleteApplication,
  getApplicationStats
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

// Candidate routes
router.post('/', protect, authorize('candidate'), submitApplication);
router.get('/my-applications', protect, authorize('candidate'), getMyApplications);

// HR routes
router.get('/stats', protect, authorize('hr'), getApplicationStats);
router.get('/', protect, authorize('hr'), getAllApplications);
router.put('/:id/status', protect, authorize('hr'), updateApplicationStatus);
router.delete('/:id', protect, authorize('hr'), deleteApplication);

// Shared routes (candidate can view their own, HR can view all)
router.get('/:id', protect, getApplication);
router.put('/:id', protect, authorize('candidate'), updateApplication);

module.exports = router;