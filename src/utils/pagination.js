/**
 * Calculate pagination metadata
 * @param {number} totalItems - Total number of items
 * @param {number} currentPage - Current page number
 * @param {number} pageSize - Items per page
 * @returns {object} - Pagination metadata
 */
const paginate = (totalItems, currentPage = 1, pageSize = 12) => {
    const totalPages = Math.ceil(totalItems / pageSize);
    const page = Math.max(1, Math.min(currentPage, totalPages));
    const offset = (page - 1) * pageSize;

    return {
        currentPage: page,
        pageSize: pageSize,
        totalItems: totalItems,
        totalPages: totalPages,
        offset: offset,
        limit: pageSize,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
        nextPage: page < totalPages ? page + 1 : null,
        prevPage: page > 1 ? page - 1 : null
    };
};

/**
 * Generate page numbers for pagination UI
 * @param {number} currentPage - Current page number
 * @param {number} totalPages - Total number of pages
 * @param {number} maxPages - Maximum page numbers to show
 * @returns {array} - Array of page numbers
 */
const getPageNumbers = (currentPage, totalPages, maxPages = 5) => {
    const pages = [];
    let startPage = Math.max(1, currentPage - Math.floor(maxPages / 2));
    let endPage = Math.min(totalPages, startPage + maxPages - 1);

    if (endPage - startPage < maxPages - 1) {
        startPage = Math.max(1, endPage - maxPages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
    }

    return pages;
};

module.exports = {
    paginate,
    getPageNumbers
};
