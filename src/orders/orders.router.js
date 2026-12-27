const router = require("express").Router();
const controller = require("./orders.controller");

// TODO: Implement the /orders routes needed to make the tests pass

const validations = [
  controller.hasDeliverTo,
  controller.hasMobileNumber,
  controller.hasDishes,
  controller.hasValidQuantities,
];

router
  .route("/")
  .get(controller.list)
  .post(...validations, controller.create);

router
  .route("/:orderId")
  .get(controller.orderExists, controller.read)
  .put(
    controller.orderExists,
    controller.hasMatchingId,
    ...validations,
    controller.hasValidStatus,
    controller.isNotDelivered,
    controller.update,
  )
  .delete(controller.orderExists, controller.isPending, controller.destroy);

module.exports = router;
