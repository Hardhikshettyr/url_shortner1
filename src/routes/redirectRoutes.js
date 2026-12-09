
const express = require("express");
const router = express.Router();

const { getLinkByCode,getLinkDetails } = require("../controllers/linkController");

router.get("/:code", getLinkByCode);
router.get("/details/:code",getLinkDetails)

module.exports = router;