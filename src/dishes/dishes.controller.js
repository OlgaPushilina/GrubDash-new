const path = require("path");

// Use the existing dishes data
const dishes = require(path.resolve("src/data/dishes-data"));

// Use this function to assign ID's when necessary
const nextId = require("../utils/nextId");

// TODO: Implement the /dishes handlers needed to make the tests pass

function list(request, response) {
  response.status(200).json({ data: dishes });
}

// Validation middleware to check if the dish data is valid
function hasValidDish(request, response, next) {
  const data = request.body && request.body.data;

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return next({ status: 400, message: "Dish data is required." });
  }

  for (const field of ["name", "description", "image_url"]) {
    if (typeof data[field] !== "string" || data[field].trim() === "") {
      return next({ status: 400, message: `${field} is required.` });
    }
  }

  if (typeof data.price !== "number" || data.price <= 0) {
    return next({
      status: 400,
      message: "price must be a number greater than zero.",
    });
  }

  next();
}

function create(request, response) {
  const dish = {
    ...request.body.data,
    id: nextId(),
  };

  dishes.push(dish);
  response.status(201).json({ data: dish });
}

function update(request, response) {
  const updatedDish = {
    ...request.body.data,
    id: request.params.dishId,
  };

  const index = dishes.indexOf(request.dish);
  dishes[index] = updatedDish;

  response.status(200).json({ data: updatedDish });
}

module.exports = {
  list,
  create,
  hasValidDish,
  update,
};
