const Application = require('../models/Application');
const { sendApplicationSubmittedEmail, sendStatusUpdateEmail, sendHRNotification } = require('../utils/emailService');

// @desc    Submit a new application
// @route   POST /api/applications
// @access  Private (Candidate)
exports.submitApplication = async (req, res) => {
  try {
    const applicationData = {
      ...req.body,
      applicant: req.user._id
    };

    const application = await Application.create(applicationData);

    // Send confirmation email to applicant
    try {
      await sendApplicationSubmittedEmail(application);
      await sendHRNotification(application);
    } catch (emailError) {
      console.error('Failed to send emails:', emailError);
    }

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    console.error('Submit application error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit application',
      error: error.message
    });
  }
};

// @desc    Get applications for current user
// @route   GET /api/applications/my-applications
// @access  Private (Candidate)
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .sort('-submittedAt');

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch applications',
      error: error.message
    });
  }
};

// @desc    Get single application
// @route   GET /api/applications/:id
// @access  Private
exports.getApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('applicant', 'fullName email phone');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check if user is authorized (owner or HR)
    if (application.applicant._id.toString() !== req.user._id.toString() && req.user.role !== 'hr') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this application'
      });
    }

    res.status(200).json({
      success: true,
      application
    });
  } catch (error) {
    console.error('Get application error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch application',
      error: error.message
    });
  }
};

// @desc    Update application (for applicant to edit their own)
// @route   PUT /api/applications/:id
// @access  Private (Candidate)
exports.updateApplication = async (req, res) => {
  try {
    let application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check if user owns the application
    if (application.applicant.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this application'
      });
    }

    // Don't allow updating if already processed
    if (application.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Cannot update application after it has been reviewed'
      });
    }

    application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Application updated successfully',
      application
    });
  } catch (error) {
    console.error('Update application error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update application',
      error: error.message
    });
  }
};

// @desc    Get all applications (for HR)
// @route   GET /api/applications
// @access  Private (HR)
exports.getAllApplications = async (req, res) => {
  try {
    const { status, position, search } = req.query;

    let query = {};

    if (status) query.status = status;
    if (position) query.position = position;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const applications = await Application.find(query)
      .populate('applicant', 'fullName email phone')
      .sort('-submittedAt');

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    console.error('Get all applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch applications',
      error: error.message
    });
  }
};

// @desc    Update application status (for HR)
// @route   PUT /api/applications/:id/status
// @access  Private (HR)
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status, hrNotes } = req.body;

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    const oldStatus = application.status;
    application.status = status;
    if (hrNotes) application.hrNotes = hrNotes;

    await application.save();

    // Send email notification if status changed
    if (oldStatus !== status) {
      try {
        await sendStatusUpdateEmail(application, status);
      } catch (emailError) {
        console.error('Failed to send status update email:', emailError);
      }
    }

    res.status(200).json({
      success: true,
      message: 'Application status updated successfully',
      application
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update application status',
      error: error.message
    });
  }
};

// @desc    Delete application
// @route   DELETE /api/applications/:id
// @access  Private (HR)
exports.deleteApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    await application.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully'
    });
  } catch (error) {
    console.error('Delete application error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete application',
      error: error.message
    });
  }
};

// @desc    Get application statistics (for HR dashboard)
// @route   GET /api/applications/stats
// @access  Private (HR)
exports.getApplicationStats = async (req, res) => {
  try {
    const stats = await Application.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalApplications = await Application.countDocuments();
    const recentApplications = await Application.find()
      .sort('-submittedAt')
      .limit(5)
      .populate('applicant', 'fullName email');

    res.status(200).json({
      success: true,
      stats: {
        total: totalApplications,
        byStatus: stats,
        recent: recentApplications
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: error.message
    });
  }
};