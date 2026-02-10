const { User, Address } = require('../models');

class UserService {
  async createUser(userData) {
    const passwordHash = await User.hashPassword(userData.password);
    return await User.create({
      ...userData,
      password_hash: passwordHash
    });
  }

  async getUserById(userId) {
    return await User.findByPk(userId, {
      include: [{ model: Address, as: 'addresses' }]
    });
  }

  async getUserByEmail(email) {
    return await User.findOne({ where: { email } });
  }

  async updateUser(userId, userData) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found');
    return await user.update(userData);
  }

  async authenticateUser(email, password) {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = await user.validatePassword(password);
    return isValid ? user : null;
  }
}

module.exports = new UserService();
