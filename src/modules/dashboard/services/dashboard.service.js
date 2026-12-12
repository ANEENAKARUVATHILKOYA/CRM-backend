const { Lead } = require("../../leads/models");
const { Deal } = require("../../deals/models");
const { Op } = require("sequelize");

const getDashboardStatistics = async () => {
  // Total number of leads
  const totalLeads = await Lead.count();

  // Active deals: exclude won and lost stages
  const activeDeals = await Deal.count({
    where: {
      deal_stage: {
        [Op.notIn]: ["won", "lost"],
      },
    },
  });

  // Closed deals: won deals only
  const closedDeals = await Deal.count({
    where: {
      deal_stage: "won",
    },
  });

  // Current month's revenue from won deals
  const today = new Date();

  const startOfMonth = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)
  );

  const startOfNextMonth = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 1)
  );

 const monthlyRevenue = await Deal.sum("amount", {
  where: {
    deal_stage: "won",
    closed_at: {
      [Op.gte]: startOfMonth,
      [Op.lt]: startOfNextMonth,
    },
  },
});

  return {
    totalLeads,
    activeDeals,
    closedDeals,
    monthlyRevenue: Number(monthlyRevenue || 0),
  };
};


const getConversionProgress = async () => {
  const totalLeads = await Lead.count();

  if (totalLeads === 0) {
    return [
      { label: "Contact", value: 0 },
      { label: "Qualified Lead", value: 0 },
      { label: "Proposal Sent", value: 0 },
      { label: "Negotiation", value: 0 },
      { label: "Closed Won", value: 0 },
      { label: "Closed Lost", value: 0 },
    ];
  }

  // Count leads at each lead status
  const contactedLeads = await Lead.count({
    where: { lead_status: "contacted" },
  });

  const qualifiedLeads = await Lead.count({
    where: { lead_status: "qualified" },
  });

  // Count unique leads associated with deals at each stage
  const countDealsByStage = async (stage) => {
    return await Deal.count({
      where: { deal_stage: stage },
      distinct: true,
      col: "associated_lead_id",
    });
  };

  const proposalLeads = await countDealsByStage("proposal");
  const negotiationLeads = await countDealsByStage("negotiation");
  const wonLeads = await countDealsByStage("won");
  const lostLeads = await countDealsByStage("lost");

  const calculatePercentage = (count) => {
    return Number(((count / totalLeads) * 100).toFixed(2));
  };

  return [
    { label: "Contact", value: calculatePercentage(contactedLeads) },
    { label: "Qualified Lead", value: calculatePercentage(qualifiedLeads) },
    { label: "Proposal Sent", value: calculatePercentage(proposalLeads) },
    { label: "Negotiation", value: calculatePercentage(negotiationLeads) },
    { label: "Closed Won", value: calculatePercentage(wonLeads) },
    { label: "Closed Lost", value: calculatePercentage(lostLeads) },
  ];
};


const getSalesReport = async (period = "year") => {
  if (!["day", "month", "year"].includes(period)) {
    const error = new Error("Invalid sales report period");
    error.statusCode = 400;
    throw error;
  }

  const now = new Date();

  let startDate;
  let endDate;
  let labels = [];

  if (period === "day") {
    startDate = new Date(Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate()
    ));

    endDate = new Date(startDate);
    endDate.setUTCDate(endDate.getUTCDate() + 1);

    labels = Array.from({ length: 24 }, (_, hour) => {
      return new Date(Date.UTC(2020, 0, 1, hour))
        .toLocaleTimeString("en-US", {
          hour: "numeric",
          hour12: true,
          timeZone: "UTC",
        });
    });
  }

  if (period === "month") {
    startDate = new Date(Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      1
    ));

    endDate = new Date(Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth() + 1,
      1
    ));

    const daysInMonth = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0)
    ).getUTCDate();

    labels = Array.from(
      { length: daysInMonth },
      (_, index) => String(index + 1)
    );
  }

  if (period === "year") {
    startDate = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
    endDate = new Date(Date.UTC(now.getUTCFullYear() + 1, 0, 1));

    labels = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
  }

  const wonDeals = await Deal.findAll({
    attributes: ["amount", "closed_at"],
    where: {
      deal_stage: "won",
      closed_at: {
        [Op.gte]: startDate,
        [Op.lt]: endDate,
      },
    },
    raw: true,
  });

  const salesMap = {};

  labels.forEach((label) => {
    salesMap[label] = 0;
  });

  wonDeals.forEach((deal) => {
    const closedDate = new Date(deal.closed_at);
    let label;

    if (period === "day") {
      label = closedDate.toLocaleTimeString("en-US", {
        hour: "numeric",
        hour12: true,
        timeZone: "UTC",
      });
    } else if (period === "month") {
      label = String(closedDate.getUTCDate());
    } else {
      label = labels[closedDate.getUTCMonth()];
    }

    salesMap[label] += Number(deal.amount);
  });

  return labels.map((label) => ({
    label,
    sales: Number(salesMap[label].toFixed(2)),
  }));
};



const { User } = require("../../users/models");

const getTeamPerformance = async () => {
  const users = await User.findAll({
    attributes: ["id", "first_name", "last_name"],
    where: {
      is_active: true,
    },
    order: [["first_name", "ASC"]],
  });

  const today = new Date();

  const startOfMonth = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)
  );

  const startOfNextMonth = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 1)
  );

  const startOfPreviousMonth = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - 1, 1)
  );

  const teamData = await Promise.all(
    users.map(async (user) => {
      const activeDeals = await Deal.count({
        where: {
          deal_owner_id: user.id,
          deal_stage: {
            [Op.notIn]: ["won", "lost"],
          },
        },
      });

      const closedDeals = await Deal.count({
        where: {
          deal_owner_id: user.id,
          deal_stage: "won",
        },
      });

      const revenue = await Deal.sum("amount", {
        where: {
          deal_owner_id: user.id,
          deal_stage: "won",
        },
      });

      const currentMonthRevenue = await Deal.sum("amount", {
        where: {
          deal_owner_id: user.id,
          deal_stage: "won",
          closed_at: {
            [Op.gte]: startOfMonth,
            [Op.lt]: startOfNextMonth,
          },
        },
      });

      const previousMonthRevenue = await Deal.sum("amount", {
        where: {
          deal_owner_id: user.id,
          deal_stage: "won",
          closed_at: {
            [Op.gte]: startOfPreviousMonth,
            [Op.lt]: startOfMonth,
          },
        },
      });

      const current = Number(currentMonthRevenue || 0);
      const previous = Number(previousMonthRevenue || 0);

      let trend = "0%";

      if (previous === 0 && current > 0) {
        trend = "New";
      } else if (previous > 0) {
        const percentage = ((current - previous) / previous) * 100;

        trend = `${percentage >= 0 ? "+" : ""}${percentage.toFixed(1)}%`;
      }

      return {
        id: user.id,
        employee: `${user.first_name} ${user.last_name}`,
        activeDeals,
        closedDeals,
        revenue: Number(revenue || 0),
        trend,
      };
    })
  );

  return teamData;
};

const getTeamPerformanceCSV = async () => {
  const teamData = await getTeamPerformance();

  const headers = [
    "Employee",
    "Active Deals",
    "Closed Deals",
    "Revenue",
    "Trend",
  ];

  const rows = teamData.map((employee) => [
    employee.employee,
    employee.activeDeals,
    employee.closedDeals,
    employee.revenue,
    employee.trend,
  ]);

  const escapeCSV = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  return [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\r\n");
};

module.exports = {
  getDashboardStatistics,
  getConversionProgress,
  getSalesReport,
  getTeamPerformance,
  getTeamPerformanceCSV
};
