const bcrypt = require("bcryptjs");

const db = require("../db/pool");
const User = require("../db/User");

const user = new User(db);

exports.createUserAccount = async (userObject) => {
  const hashedPassword = await bcrypt.hash(userObject.password, 10);

  return await user.createUser({
    ...userObject,
    password: hashedPassword,
  });
};
