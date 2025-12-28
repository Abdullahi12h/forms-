const feeController=require("../controller/feeController")
const express=require("express")
const router=express.Router()

router.post("/create/fee", feeController.createFee)
router.get("/read/fee", feeController.readFee)
router.get("/readsingle/fee/:id", feeController.readSingle)
router.delete("/delete/fee/:id", feeController.deleteFee)
router.put("/update/fee/:id", feeController.updateFee)


module.exports=router