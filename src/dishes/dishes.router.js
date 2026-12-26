const router = require("express").Router();
const controller = require("./dishes.controller");
const methodNotAllowed = require("../errors/methodNotAllowed");

// TODO: Implement the /dishes routes needed to make the tests pass

router
  .route("/")
  .get(controller.list)
  .post(controller.hasValidDish, controller.create)
  .all(methodNotAllowed);

router
  .route("/:dishId")
  .put(
    controller.dishExists,
    controller.hasValidDish,
    controller.hasMatchingId,
    controller.update,
  )
  .get(controller.dishExists, controller.read)
  .all(methodNotAllowed);

module.exports = router;
