const Database = require("./Database");

class User extends Database {
  constructor(pool) {
    super(pool);
  }

  async createUser(userObject) {
    const { firstName, lastName, email, password } = userObject;

    const newUser = await this.query(
      "INSERT INTO users (first_name, last_name, email, password) VALUES ($1, $2, $3, $4) RETURNING id;",
      [firstName, lastName, email, password]
    );

    return newUser[0];
  }

  async selectUserById(userId) {
    const user = await this.query("SELECT * FROM users WHERE id = $1", [
      userId,
    ]);

    return user[0];
  }

  async selectUserByEmail(userEmail) {
    const user = await this.query("SELECT * FROM users WHERE email = $1", [
      userEmail,
    ]);

    return user[0];
  }

  async updateUserToMemberById(userId) {
    return this.query("UPDATE users SET is_club_member = TRUE WHERE id = $1;", [
      userId,
    ]);
  }

  async updateMemberToAdminById(userId) {
    return this.query("UPDATE users SET is_admin = TRUE WHERE id = $1;", [
      userId,
    ]);
  }
}

module.exports = User;
