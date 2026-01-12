# Copilot Instructions for Anythink-Market Calculator App

## Architecture Overview
This is a Node.js Express application providing a REST API for arithmetic operations with a client-side calculator UI.

- **Server**: `server.js` - Express app serving static files from `public/` and API routes from `api/routes.js`
- **API**: Single endpoint `GET /arithmetic` with query params: `operation`, `operand1`, `operand2`
- **Operations**: `add`, `subtract`, `multiply`, `divide` (map from client symbols `+`, `-`, `*`, `/`)
- **Client**: `public/index.html` + `client.js` - State machine calculator (states: start, operand1, operator, operand2, complete)
- **Validation**: Operands must match `/^(-)?[0-9\.]+(e(-)?[0-9]+)?$/` and have ≤1 non-digit char (for decimal)

## Key Workflows
- **Run app**: `npm start` (nodemon server.js on port 3000)
- **Test**: `npm test` (mocha with nyc coverage + gulp inlinesource for HTML reports in coverage/report/)
- **Lint**: `npm run lint` (eslint on api/**/*.js and server.js)
- **Build**: No-op (`npm run build` exits 0), but test includes gulp inlinesource for coverage HTML

## Conventions
- **Error handling**: Throw Error in controller, caught by Express error middleware (400 status, {error: message})
- **Response format**: `{result: number}` for success
- **Client AJAX**: XMLHttpRequest GET to /arithmetic, sets loading state disabling buttons
- **Display formatting**: Exponential notation for large/small numbers (>99999999, <0.0000001)
- **Tests**: Use supertest(app), chai expect, global setup in test/helpers.js
- **Coverage**: nyc with cobertura, html, text reporters; HTML inlined via gulp

## Patterns
- **Controller exports**: `exports.calculate = function(req, res)` with inline error middleware
- **Routes**: `module.exports = function(app)` adding routes to passed app
- **Client state**: Finite state machine for calculator input logic
- **Validation regex**: Strict number parsing, rejects multiple decimals/signs

## TODOs/Extensions
- Add `power` operation (^) - update operations object, client switch, tests
- Keyboard support: Already implemented in client.js keypress listener
- Test coverage: Add tests for remaining operations (subtract, multiply, divide) following addition patterns

Reference: `api/controller.js` for validation, `public/client.js` for UI logic, `test/arithmetic.test.js` for test structure</content>
<parameter name="filePath">/workspaces/Anythink-Market-5ycxhzh1/.github/copilot-instructions.md