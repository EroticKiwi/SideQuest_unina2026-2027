import express from "express";
import morgan from "morgan"; // it's a logger
import cors from "cors"; // to allow different origins access to the server
import swaggerUI from "swagger-ui-express"; // for apis
import swaggerJSDoc from "swagger-jsdoc"; // for apis

const app = express(); // create express app
const PORT = 3000;

app.use(morgan('dev')); // for http request logging purposes
app.use(cors()); // to make API acessible from anywhere

// parse incoming requests with JSON payload, so we can always use JSON.
app.use(express.json());

//error handler, if error occured return error number or error 500
app.use( (err, req, res, next) => {
  console.log(err.stack);
  res.status(err.status || 500).json({
    code: err.status || 500,
    description: err.message || "An error occurred"
  });
});

//generate OpenAPI spec and show swagger ui
// Initialize swagger-jsdoc -> returns validated swagger spec in json format
const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.1.1',
    info: {
      title: 'SideQuest REST API',
      version: '1.0.0',
    },
  },
  apis: ['./routes/*Router.js'], // takes all files ending in 'Router.js'
});

app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));

app.listen(PORT); // server starts