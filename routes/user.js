const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.post("/", userController.create);
router.get("/", userController.getAll);

router.post("/activate", userController.activate);

router.get("/username/:username", userController.getByUsername);
router.get("/:id", userController.getById);
router.put("/:id", userController.update);
router.delete("/:id", userController.softDelete);

module.exports = router;
