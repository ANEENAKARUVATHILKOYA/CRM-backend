
const meetingService = require("../services/meeting.service");

const createMeeting = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const meeting = await meetingService.createMeeting(
      {
        ...req.body,
        related_type: relatedType,
        related_id: Number(relatedId),
      },
      req.user.id
    );

    return res.status(201).json({
      success: true,
      message: "Meeting created successfully",
      data: meeting,
    });
  } catch (error) {
    next(error);
  }
};

const getMeetings = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const meetings = await meetingService.getMeetingsByRelatedRecord(
      relatedType,
      Number(relatedId)
    );

    return res.status(200).json({
      success: true,
      totalRecords: meetings.length,
      data: meetings,
    });
  } catch (error) {
    next(error);
  }
};

const updateMeeting = async (req, res, next) => {
  try {
    const meeting = await meetingService.updateMeeting(
      Number(req.params.meetingId),
      req.body,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Meeting updated successfully",
      data: meeting,
    });
  } catch (error) {
    next(error);
  }
};

const deleteMeeting = async (req, res, next) => {
  try {
    await meetingService.deleteMeeting(
      Number(req.params.meetingId),
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Meeting deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMeeting,
  getMeetings,
  updateMeeting,
  deleteMeeting,
};

