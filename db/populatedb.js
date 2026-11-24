const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY, 
first_name VARCHAR ( 255 ), last_name VARCHAR ( 255 ), email VARCHAR ( 255 ), password VARCHAR ( 255 ), is_club_member BOOLEAN DEFAULT false, is_admin BOOLEAN DEFAULT false);

CREATE TABLE IF NOT EXISTS messages (
   id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
   msg_title VARCHAR ( 255 ), msg_body VARCHAR, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, user_id INTEGER REFERENCES users(id)
);
`;

async function main() {
  // Read: https://nodejs.org/docs/latest/api/process.html
  //Use Neon db for backend https://neon.tech
  // Use https://vercel.com for frontend
  // To use this file run node db/populatedb.js connectionString
  const connectionString = process.argv[2];

  // Safety check: If the user forgot to type an address, stop immediately
  if (!connectionString) {
    console.error("Please provide a database connection string!");
    process.exit(1);
  }
  console.log("seeding...");
  const client = new Client({
    connectionString,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
