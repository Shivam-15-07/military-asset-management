const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Military Management API",
      version: "1.0.0",
      description: "API documentation for Military Management System",
    },
    // servers: [
    //   {
    //     url: "http://localhost:5001/api",
    //   },
    // ],
    // components: {
    //   securitySchemes: {
    //     bearerAuth: {
    //       type: "http",
    //       scheme: "bearer",
    //       bearerFormat: "JWT",
    //     },
    //   },
    // },
  },
  apis: ["./src/routes/*.js"], // Path to your route files with JSDoc comments
};

const specs = swaggerJsdoc(options);

module.exports = specs;  // ✅ export only specs
