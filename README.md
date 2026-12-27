## Project Reflection

### Problem-Solving Approach

I approached this project by separating the dishes and orders resources and handling each operation one at a time. I started with the dish endpoints, working through listing, creating, reading, and updating before moving to orders. This made it easier to understand the shared patterns and to catch validation issues early.

When debugging, I ran the dish tests separately from the order tests. This helped identify whether a failure belonged to the route, middleware, or response format. I then reviewed middleware order, because validation and lookup functions can change the response depending on when they run. After that, I ran the complete test suite to confirm that both resources worked together.

### Key Technical Decisions

I used named middleware and handler functions so each route clearly described what it was doing. The validation functions were kept separate, making field checks, quantity checks, ID checks, and status checks easier to test and reuse for POST and PUT requests.

When an order or dish was found, I stored it in `response.locals` rather than adding custom properties to the request. The route parameter and request body still come from `request.params` and `request.body`. Update handlers preserve the route ID by setting the `id` property after spreading the submitted data, while `hasMatchingId` also rejects mismatched non-empty IDs.

Unsupported methods are handled by `methodNotAllowed`, while missing resources produce `404` responses. Invalid input returns `400`, successful operations use the appropriate `200`, `201`, or `204` status, and orders cannot be deleted unless they are pending or updated after being delivered.

### How the Code Follows the Design

`GET /orders` is a good example of the whole flow. `app.js` sends everything under `/orders` to the orders router. The router sends GET on `/` to the `list` function in the controller, and `list` just returns `{ data: orders }`. There's nothing to validate, so it's one line.

The other order routes build on that. `POST /orders` runs the field and dish checks before creating the order with a new id from `nextId()`. `PUT` adds checks for the id and the status, and `DELETE` only works if the order is still pending.

### Process Log

- Initialized the project and reviewed the existing dish and order data, routes, utilities, and tests.
- Implemented the dish list and create handlers.
- Added the dish POST and GET routes.
- Added dish field validation for create and update operations.
- Implemented dish lookup, read, and update handlers.
- Added method-not-allowed handling to dish routes.
- Implemented the order list and create handlers.
- Added order lookup and read handlers.
- Implemented order update and ID validation.
- Added validation for delivery details, dishes, quantities, and order statuses.
- Added order deletion for pending orders only.
- Prevented updates to delivered orders.
- Added method-not-allowed handling to order routes.
- Updated lookup middleware and handlers to use `response.locals`.
- Removed remaining TODO comments.
- Ran the complete test suite and confirmed that all tests pass.

## AI Use Disclosure

Yes - I used AI tools to help for this project. I asked AI to explain concepts I haven't fully understand. I shared my plan to implement the project and asked for feedback. It helped me to debug, when I got an error I asked what this error message meant and how I could fix it. AI tools also helped me to locate parts of the official docs that cover the concepts I needed.

## Area to improve

I could further improve the project by using a real database. Currently everything lives in arrays, so all changes are lost when the server restarts. Moving to database would keep the data.