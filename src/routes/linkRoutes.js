const express =require("express");

const router=express.Router();

const {createLink,getAllLinks,getLinkByCode,getLinkDetails}=require("../controllers/linkController");

router.post("/",createLink);
router.get("/", getAllLinks);


module.exports=router;