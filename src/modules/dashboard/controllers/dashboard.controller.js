const dashboardService = require("../services/dashboard.service");

const getStatistics = async (req, res, next) => {
  try {
    const data = await dashboardService.getDashboardStatistics();

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getConversion = async (req, res, next) => {
  try {
    const data = await dashboardService.getConversionProgress();

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getSalesReport = async (req, res, next) => {
  try {
    const { period = "year" } = req.query;

    const data = await dashboardService.getSalesReport(period);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getTeamPerformance = async (req, res, next) => {
  try {
    const data = await dashboardService.getTeamPerformance();

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};


const exportTeamPerformance = async (req, res, next) => {
  try {
    const csv = await dashboardService.getTeamPerformanceCSV();

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="team-performance.csv"'
    );

    return res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStatistics,
  getConversion,
  getSalesReport,
  getTeamPerformance,
exportTeamPerformance
};