const path = require("path");

// Use the existing dishes data
const dishes = require(path.resolve("src/data/dishes-data"));

// Use this function to assign ID's when necessary
const nextId = require("../utils/nextId");

// TODO: Implement the /dishes handlers needed to make the tests pass

function list(request, response) {
  response.status(200).json({ data: dishes });
}

function create(request, response) {
  const dish = {
    ...request.body.data,
    id: nextId(),
  };

  dishes.push(dish);
  response.status(201).json({ data: dish });
}

module.exports = {
  list,
  create,
};
