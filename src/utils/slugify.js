const slugify = require('slugify');

/**
 * Generate URL-friendly slug from text
 * @param {string} text - Text to slugify
 * @param {object} options - Slugify options
 * @returns {string} - Generated slug
 */
const generateSlug = (text, options = {}) => {
    const defaultOptions = {
        lower: true,
        strict: true,
        remove: /[*+~.()'"!:@]/g
    };

    return slugify(text, { ...defaultOptions, ...options });
};

/**
 * Generate unique slug by appending number if needed
 * @param {string} text - Text to slugify
 * @param {function} checkExists - Async function to check if slug exists
 * @returns {Promise<string>} - Unique slug
 */
const generateUniqueSlug = async (text, checkExists) => {
    let slug = generateSlug(text);
    let counter = 1;
    let originalSlug = slug;

    while (await checkExists(slug)) {
        slug = `${originalSlug}-${counter}`;
        counter++;
    }

    return slug;
};

module.exports = {
    generateSlug,
    generateUniqueSlug
};
