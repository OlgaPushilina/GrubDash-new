const router = require("express").Router();
const controller = require("./dishes.controller");

// TODO: Implement the /dishes routes needed to make the tests pass

router
  .route("/")
  .get(controller.list)
  .post(controller.hasValidDish, controller.create);

router
  .route("/:dishId")
  .put(
    controller.dishExists,
    controller.hasValidDish,
    controller.hasMatchingId,
    controller.update,
  )
  .get(controller.dishExists, controller.read);

module.exports = router;
