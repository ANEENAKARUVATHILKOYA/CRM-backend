const emailService = require("../services/email.service");

const createEmail = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const email = await emailService.createEmail(
      {
        ...req.body,
        related_type: relatedType,
        related_id: Number(relatedId),
      },
      req.user.id
    );

    return res.status(201).json({
      success: true,
      message: "Email activity recorded successfully",
      data: email,
    });
  } catch (error) {
    next(error);
  }
};

const getEmails = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const emails = await emailService.getEmailsByRelatedRecord(
      relatedType,
      Number(relatedId)
    );

    return res.status(200).json({
      success: true,
      totalRecords: emails.length,
      data: emails,
    });
  } catch (error) {
    next(error);
  }
};

const updateEmail = async (req, res, next) => {
  try {
    const email = await emailService.updateEmail(
      Number(req.params.emailId),
      req.body,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Email activity updated successfully",
      data: email,
    });
  } catch (error) {
    next(error);
  }
};

const deleteEmail = async (req, res, next) => {
  try {
    await emailService.deleteEmail(
      Number(req.params.emailId),
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Email activity deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEmail,
  getEmails,
  updateEmail,
  deleteEmail,
};
