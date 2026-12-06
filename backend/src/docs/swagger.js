const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Electronics Shop API",
      version: "1.0.0",
      description:
        "API documentation for the Electronics Shop MVP — products, orders, and admin auth.",
    },
    servers: [
      {
        url: "http://localhost:5000/api",
        description: "Local development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/routes/*.js"], // reads JSDoc comments from route files
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
