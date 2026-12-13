
const express = require("express");
const router = express.Router();

const { getLinkByCode } = require("../controllers/linkController");

router.get("/:code", getLinkByCode);


module.exports = router;