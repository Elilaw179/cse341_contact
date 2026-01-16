const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Contacts API',
      version: '1.0.0',
      description: 'API for managing contacts'
    }
  },
  apis: ['./routes/*.js']
};

module.exports = swaggerJsdoc(options);
