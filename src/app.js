// // // require("dotenv").config();
// // const express = require('express');
// // const helmet = require('helmet');
// // const cors = require('cors');
// // const xss = require('xss-clean');
// // const hpp = require('hpp');
// // const morgan = require('morgan');
// // const swaggerUi = require('swagger-ui-express');

// // // Import rate limiters, error handler, audit logger, swagger specs
// // const { apiLimiter, authLimiter } = require('./middlewares/rateLimiter');
// // const auditLogger = require('./middlewares/auditLogger');
// // const errorHandler = require('./middlewares/errorHandler');
// // const specs = require('./swagger');  // your swaggerJsdoc spec

// // // --------- CREATE EXPRESS APP ---------
// // const app = express();  // ✅ this must exist

// // // --------- BODY PARSERS ---------
// // app.use(express.json());
// // app.use(express.urlencoded({ extended: true }));

// // // --------- SECURITY ---------
// // app.use(helmet({ contentSecurityPolicy: false }));
// // app.use(cors());
// // app.use(xss());
// // app.use(hpp());

// // // --------- LOGGING ---------
// // app.use(morgan('dev'));

// // // --------- RATE LIMITING ---------
// // app.use("/api", apiLimiter);
// // app.use("/api/auth/login", authLimiter);

// // // --------- AUDIT LOGGER ---------
// // app.use(auditLogger);

// // // --------- ROUTES ---------
// // app.use('/api/auth', require('./routes/auth'));
// // app.use('/api/dashboard', require('./routes/dashboard'));
// // app.use('/api/purchases', require('./routes/purchases'));
// // app.use('/api/transfers', require('./routes/transfers'));
// // app.use('/api/assignments', require('./routes/assignments'));
// // app.use('/api/expenditures', require('./routes/expenditures'));
// // app.use('/api/logs', require('./routes/logs'));

// // // --------- SWAGGER ---------
// // app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(specs));

// // // --------- ERROR HANDLER LAST ---------
// // app.use(errorHandler);

// // // --------- EXPORT APP ---------
// // module.exports = app;
// // require("dotenv").config();
// const express = require('express');
// const helmet = require('helmet');
// const cors = require('cors');
// const xss = require('xss-clean');
// const hpp = require('hpp');
// const morgan = require('morgan');
// const swaggerUi = require('swagger-ui-express');

// // Import rate limiters, error handler, audit logger, swagger specs
// const { apiLimiter, authLimiter } = require('./middlewares/rateLimiter');
// const auditLogger = require('./middlewares/auditLogger');
// const errorHandler = require('./middlewares/errorHandler');
// const specs = require('./swagger');  // your swaggerJsdoc spec

// // --------- CREATE EXPRESS APP ---------
// const app = express();  // ✅ keep this

// // --------- BODY PARSERS ---------
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // --------- SECURITY ---------
// app.use(helmet({ contentSecurityPolicy: false }));
// app.use(cors());
// app.use(xss());
// app.use(hpp());

// // --------- LOGGING ---------
// app.use(morgan('dev'));

// // --------- RATE LIMITING ---------
// app.use("/api", apiLimiter);
// app.use("/api/auth/login", authLimiter);

// // --------- AUDIT LOGGER ---------
// app.use(auditLogger);

// // --------- ROUTES ---------
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/dashboard', require('./routes/dashboard'));
// app.use('/api/purchases', require('./routes/purchases'));
// app.use('/api/transfers', require('./routes/transfers'));
// app.use('/api/assignments', require('./routes/assignments'));
// app.use('/api/expenditures', require('./routes/expenditures'));
// app.use('/api/logs', require('./routes/logs'));

// // --------- SWAGGER ---------
// app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(specs));

// // --------- ERROR HANDLER LAST ---------
// app.use(errorHandler);

// // --------- EXPORT APP ---------
// module.exports = app;
require("dotenv").config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const xss = require('xss-clean');
const hpp = require('hpp');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');

// Import rate limiters, error handler, audit logger, swagger specs
const { apiLimiter, authLimiter } = require('./middleware/rateLimiter');
const auditLogger = require('./middleware/auditLogger');
const errorHandler = require('./middleware/errorHandler');
const specs = require('./config/swagger');  // your swaggerJsdoc spec

// --------- CREATE EXPRESS APP ---------
const app = express();  // ✅ this must exist

// --------- BODY PARSERS ---------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --------- SECURITY ---------
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(xss());
app.use(hpp());

// --------- LOGGING ---------
app.use(morgan('dev'));

// --------- RATE LIMITING ---------
app.use("/api", apiLimiter);
app.use("/api/auth/login", authLimiter);

// --------- AUDIT LOGGER ---------
app.use(auditLogger);

// --------- ROUTES ---------
app.use('/api/auth', require('./routes/auth'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/purchases', require('./routes/purchases'));
app.use('/api/transfers', require('./routes/transfers'));
app.use('/api/assignments', require('./routes/assignments'));
app.use('/api/expenditures', require('./routes/expenditures'));
app.use('/api/logs', require('./routes/logs'));

// --------- SWAGGER ---------
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(specs));

// --------- ERROR HANDLER LAST ---------
app.use(errorHandler);

// --------- EXPORT APP ---------
module.exports = app;
