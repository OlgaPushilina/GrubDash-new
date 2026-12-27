const path = require("path");

// Use the existing order data
const orders = require(path.resolve("src/data/orders-data"));

// Use this function to assigh ID's when necessary
const nextId = require("../utils/nextId");

// TODO: Implement the /orders handlers needed to make the tests pass

// Validation middleware
function orderExists(request, response, next) {
  const order = orders.find((item) => item.id === request.params.orderId);

  if (!order) {
    return next({
      status: 404,
      message: `Order ${request.params.orderId} not found.`,
    });
  }

  response.locals.order = order;
  next();
}

function hasMatchingId(request, response, next) {
  const { id } = request.body.data;

  // ID may be omitted or empty; a non-empty ID must match the URL.
  if (id && id !== request.params.orderId) {
    return next({
      status: 400,
      message: `Order id does not match route id. Order: ${id}, Route: ${request.params.orderId}.`,
    });
  }

  next();
}

function isPending(request, response, next) {
  if (response.locals.order.status !== "pending") {
    return next({
      status: 400,
      message: "An order cannot be deleted unless it is pending.",
    });
  }

  next();
}

function hasDeliverTo(request, response, next) {
  const data = request.body && request.body.data;

  if (
    !data ||
    typeof data.deliverTo !== "string" ||
    data.deliverTo.trim() === ""
  ) {
    return next({
      status: 400,
      message: "Order must include a deliverTo",
    });
  }

  next();
}

function hasMobileNumber(request, response, next) {
  const data = request.body && request.body.data;

  if (
    !data ||
    typeof data.mobileNumber !== "string" ||
    data.mobileNumber.trim() === ""
  ) {
    return next({
      status: 400,
      message: "Order must include a mobileNumber",
    });
  }

  next();
}

function hasDishes(request, response, next) {
  const data = request.body && request.body.data;

  if (!data || !Array.isArray(data.dishes) || data.dishes.length === 0) {
    return next({
      status: 400,
      message: "Order must include at least one dish",
    });
  }

  next();
}

function hasValidQuantities(request, response, next) {
  const dishes = request.body.data.dishes;

  for (const [index, dish] of dishes.entries()) {
    if (!dish || !Number.isInteger(dish.quantity) || dish.quantity <= 0) {
      return next({
        status: 400,
        message: `dish ${index} must have a quantity that is an integer greater than 0`,
      });
    }
  }

  next();
}

function hasValidStatus(request, response, next) {
  const data = request.body && request.body.data;
  const validStatuses = [
    "pending",
    "preparing",
    "out-for-delivery",
    "delivered",
  ];

  if (
    !data ||
    typeof data.status !== "string" ||
    !validStatuses.includes(data.status)
  ) {
    return next({
      status: 400,
      message:
        "Order must have a status of pending, preparing, out-for-delivery, delivered",
    });
  }

  next();
}

function isNotDelivered(request, response, next) {
  if (response.locals.order.status === "delivered") {
    return next({
      status: 400,
      message: "A delivered order cannot be changed",
    });
  }

  next();
}

// Handlers
function list(request, response) {
  response.status(200).json({ data: orders });
}

function create(request, response) {
  const order = {
    ...request.body.data,
    id: nextId(),
    status: "pending",
  };

  orders.push(order);
  response.status(201).json({ data: order });
}

function read(request, response) {
  response.status(200).json({ data: response.locals.order });
}

function update(request, response) {
  const updatedOrder = {
    ...request.body.data,
    id: request.params.orderId,
  };

  const index = orders.indexOf(response.locals.order);
  orders[index] = updatedOrder;

  response.status(200).json({ data: updatedOrder });
}

function destroy(request, response) {
  const index = orders.indexOf(request.order);
  orders.splice(index, 1);

  response.status(204).end();
}

module.exports = {
  orderExists,
  hasMatchingId,
  isPending,
  hasDeliverTo,
  hasMobileNumber,
  hasDishes,
  hasValidQuantities,
  hasValidStatus,
  isNotDelivered,
  list,
  create,
  read,
  update,
  destroy,
};
