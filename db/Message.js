const Database = require("./Database");

class Message extends Database {
  constructor(pool) {
    super(pool);
  }

  async getNewestMessagesWithSenderNames(limit) {
    return this.query(
      "SELECT messages.*, users.first_name, users.last_name FROM messages INNER JOIN users ON messages.user_id = users.id ORDER BY messages.created_at DESC LIMIT ($1)",
      [limit]
    );
  }

  async createMessage(newMessageObject) {
    const { title, messageBody, userId } = newMessageObject;

    const newMessage = await this.query(
      "INSERT INTO messages (msg_title, msg_body, user_id) VALUES ($1, $2, $3) RETURNING id;",
      [title, messageBody, userId]
    );

    return newMessage[0];
  }

  async deleteMessageById(id) {
    const deleted = await this.query(
      "DELETE FROM messages WHERE id = ($1) RETURNING id",
      [id]
    );

    return deleted[0] || null;
  }
}

module.exports = Message;
