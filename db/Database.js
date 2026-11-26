class Database {
  constructor(pool) {
    this.pool = pool;
  }

  async query(query, values = []) {
    const { rows } = await this.pool.query(query, values);
    return rows;
  }
}

module.exports = Database;
