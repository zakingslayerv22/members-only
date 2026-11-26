const db = require("../db/pool");
const Message = require("../db/Message");

const message = new Message(db);

const displayHomepageGet = async (req, res) => {
  const messagesAndSenderNames = await message.getNewestMessagesWithSenderNames(
    20
  );

  res.render("messages/index", {
    messagesAndSenderNames,
    pageTitle: "Latest Messages",
  });
};

module.exports = { displayHomepageGet };
