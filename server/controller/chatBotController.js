

const express = require("express");
const db = require("../db");

const router = express.Router();

function getBotReply(message) {
  const msg = message.toLowerCase();

  if (/hello|hi|hey/.test(msg)) return 'Hi there! How can I help you?';
  if (/price|cost/.test(msg)) return 'All our services are free!';
  if (/bye|goodbye/.test(msg)) return 'Goodbye! Come back soon.';
  if (/how (are|r) (you|u)/.test(msg)) return "I'm just a bot, but I'm here to help!";
  if (/what.*your name/.test(msg)) return "I'm your virtual assistant . made  to help you with your queries. Developed by ASHIRBAD.";
  if (/how does.*work/.test(msg)) return "We connect users with high-quality templates and tools.";
  if (/what can you do|help/.test(msg)) return "I can help you with information about products, orders, downloads, and support.";
  if (/where.*find.*templates/.test(msg)) return "You can explore templates in the 'Explore' section of our site.";
  if (/do you offer support/.test(msg)) return "Yes! We offer support for all purchased templates.";
  if (/how.*contact.*support/.test(msg)) return "You can contact support via the Support tab in your dashboard.";
  if (/can i get refund/.test(msg)) return "Refunds depend on the case. Please check our refund policy or contact support.";
  if (/how to download/i.test(msg)) return "You can download your products from the 'Downloads' section after purchase.";

  return "Sorry, I don't understand. Can you rephrase?";
}


router.post("/chatBot", async (req, res) => {
  const userMessage = req.body.message;
  const botReply = getBotReply(userMessage);

  try {
    await db.query("INSERT INTO messages (sender, message) VALUES (?, ?)", ['user', userMessage]);
    await db.query("INSERT INTO messages (sender, message) VALUES (?, ?)", ['bot', botReply]);

    res.json({ reply: botReply });
  } catch (error) {
    console.error("DB error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;


