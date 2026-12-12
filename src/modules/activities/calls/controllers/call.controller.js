const callService = require("../services/call.service");

const createCall = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const call = await callService.createCall(
      {
        ...req.body,
        related_type: relatedType,
        related_id: Number(relatedId),
      },
      req.user.id
    );

    return res.status(201).json({
      success: true,
      message: "Call logged successfully",
      data: call,
    });
  } catch (error) {
    next(error);
  }
};

const getCalls = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const calls = await callService.getCallsByRelatedRecord(
      relatedType,
      Number(relatedId)
    );

    return res.status(200).json({
      success: true,
      totalRecords: calls.length,
      data: calls,
    });
  } catch (error) {
    next(error);
  }
};

const updateCall = async (req, res, next) => {
  try {
    const call = await callService.updateCall(
      Number(req.params.callId),
      req.body,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Call updated successfully",
      data: call,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCall = async (req, res, next) => {
  try {
    await callService.deleteCall(
      Number(req.params.callId),
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Call deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCall,
  getCalls,
  updateCall,
  deleteCall,
};
