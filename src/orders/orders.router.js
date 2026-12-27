const router = require("express").Router();
const controller = require("./orders.controller");

// TODO: Implement the /orders routes needed to make the tests pass

router.route("/").get(controller.list).post(controller.create);

router
  .route("/:orderId")
  .get(controller.orderExists, controller.read)
  .put(controller.orderExists, controller.hasMatchingId, controller.update)
  .delete(controller.orderExists, controller.isPending, controller.destroy);

module.exports = router;
