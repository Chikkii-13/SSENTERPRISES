
const express = require("express");

const router = express.Router();

const {
    addPOD,
    getAllPODs,
    searchPOD,
    updatePOD,
    deletePOD
} = require("../controllers/podController");

router.post("/", addPOD);
router.get("/", getAllPODs);
router.get("/:podNumber", searchPOD);
router.put("/:podNumber", updatePOD);
router.delete("/:podNumber", deletePOD);

module.exports = router;
