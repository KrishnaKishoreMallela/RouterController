const express = require("express");
const router = express.Router();
const { transformSentence } = require("../controllers/transform.controller");

router.post("/transform", transformSentence);

module.exports = router;
