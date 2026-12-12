const { Meeting } = require("../models");
const { User } = require("../../../users/models");
const { Company } = require("../../../companies/models");
const { Lead } = require("../../../leads/models");
const { Deal } = require("../../../deals/models");
const { Ticket } = require("../../../tickets/models");

const relatedModels = {
  company: Company,
  lead: Lead,
  deal: Deal,
  ticket: Ticket,
};

const validateRelatedRecord = async (relatedType, relatedId) => {
  const Model = relatedModels[relatedType];

  if (!Model) {
    const error = new Error("Invalid related record type");
    error.statusCode = 400;
    throw error;
  }

  const record = await Model.findByPk(relatedId);

  if (!record) {
    const error = new Error(`${relatedType} not found`);
    error.statusCode = 404;
    throw error;
  }
};

const validateAssignedUser = async (userId) => {
  const user = await User.findByPk(userId);

  if (!user) {
    const error = new Error("Assigned user not found");
    error.statusCode = 404;
    throw error;
  }
};

const validateMeetingTime = (startTime, endTime) => {
  if (startTime >= endTime) {
    const error = new Error(
      "Meeting end time must be later than start time"
    );
    error.statusCode = 400;
    throw error;
  }
};

const createMeeting = async (meetingData, userId) => {
  await validateRelatedRecord(
    meetingData.related_type,
    meetingData.related_id
  );

  await validateAssignedUser(meetingData.assigned_to_id);

  validateMeetingTime(
    meetingData.start_time,
    meetingData.end_time
  );

  const creator = await User.findByPk(userId);

  if (!creator) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return await Meeting.create({
    title: meetingData.title,
    date: meetingData.date,
    start_time: meetingData.start_time,
    end_time: meetingData.end_time,
    location: meetingData.location || null,
    assigned_to_id: meetingData.assigned_to_id,
    description: meetingData.description || null,
    related_type: meetingData.related_type,
    related_id: meetingData.related_id,
    created_by_id: userId,
  });
};

const getMeetingsByRelatedRecord = async (relatedType, relatedId) => {
  await validateRelatedRecord(relatedType, relatedId);

  return await Meeting.findAll({
    where: {
      related_type: relatedType,
      related_id: relatedId,
    },
    order: [
      ["date", "ASC"],
      ["start_time", "ASC"],
    ],
  });
};


const updateMeeting = async (meetingId, updateData, userId) => {
  const meeting = await Meeting.findByPk(meetingId);

  if (!meeting) {
    const error = new Error("Meeting not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the creator or assigned user can update
  if (
    Number(meeting.created_by_id) !== Number(userId) &&
    Number(meeting.assigned_to_id) !== Number(userId)
  ) {
    const error = new Error(
      "You are not authorized to update this meeting"
    );
    error.statusCode = 403;
    throw error;
  }

  const allowedFields = [
    "title",
    "date",
    "start_time",
    "end_time",
    "location",
    "assigned_to_id",
    "description",
  ];

  const filteredData = {};

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      filteredData[field] = updateData[field];
    }
  });

  const finalStartTime =
    filteredData.start_time || meeting.start_time;

  const finalEndTime =
    filteredData.end_time || meeting.end_time;

  validateMeetingTime(finalStartTime, finalEndTime);

  if (filteredData.assigned_to_id !== undefined) {
    await validateAssignedUser(filteredData.assigned_to_id);
  }

  await meeting.update(filteredData);

  return meeting;
};

const deleteMeeting = async (meetingId, userId) => {
  const meeting = await Meeting.findByPk(meetingId);

  if (!meeting) {
    const error = new Error("Meeting not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the creator or assigned user can delete
  if (
    Number(meeting.created_by_id) !== Number(userId) &&
    Number(meeting.assigned_to_id) !== Number(userId)
  ) {
    const error = new Error(
      "You are not authorized to delete this meeting"
    );
    error.statusCode = 403;
    throw error;
  }

  await meeting.destroy();

  return true;
};


module.exports = {
  createMeeting,
  getMeetingsByRelatedRecord,
  validateRelatedRecord,
  validateAssignedUser,
  validateMeetingTime,
  updateMeeting,
  deleteMeeting,
};