const path = require("path");

// Use the existing order data
const orders = require(path.resolve("src/data/orders-data"));

// Use this function to assigh ID's when necessary
const nextId = require("../utils/nextId");

// TODO: Implement the /orders handlers needed to make the tests pass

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

module.exports = {
  list,
  create,
  read,
};
