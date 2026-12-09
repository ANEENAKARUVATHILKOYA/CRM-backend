const getPagination = (page = 1, limit = 10) => {
  const currentPage = Math.max(1, parseInt(page, 10) || 1);
  const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));

  return {
    limit: pageSize,
    offset: (currentPage - 1) * pageSize,
    currentPage,
  };
};

module.exports = getPagination;