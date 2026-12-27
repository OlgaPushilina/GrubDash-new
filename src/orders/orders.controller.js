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

  request.order = order;
  next();
}

function hasMatchingId(request, response, next) {
  const { id } = request.body.data;

  // ID may be omitted or empty; a non-empty ID must match the URL.
  if (id && id !== request.params.orderId) {
    return next({
      status: 400,
      message: `Order id ${id} does not match the route id.`,
    });
  }

  next();
}

function isPending(request, response, next) {
  if (request.order.status !== "pending") {
    return next({
      status: 400,
      message: "Order must have a pending status to be deleted.",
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
  response.status(200).json({ data: request.order });
}

function update(request, response) {
  const updatedOrder = {
    ...request.body.data,
    id: request.params.orderId,
  };

  const index = orders.indexOf(request.order);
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
  list,
  create,
  read,
  update,
  destroy,
};
