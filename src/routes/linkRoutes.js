const express =require("express");

const router=express.Router();

const {createLink,getAllLinks,getLinkDetails,updateLink,deleteLink}=require("../controllers/linkController");

router.post("/",createLink);
router.get("/", getAllLinks);
router.get("/:code", getLinkDetails);
router.put("/:code", updateLink);
router.delete("/:code", deleteLink);


module.exports=router;