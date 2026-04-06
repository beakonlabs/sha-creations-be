var createError = require("http-errors");
var express = require("express");
var logger = require("morgan");
var cors = require("cors");

var app = express();

app.use(cors());
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const analyticsRouter = require("./src/modules/analytics/analytics.router");
const authRouter = require("./src/modules/auth/auth.router");
const merchantRouter = require("./src/modules/merchant/merchant.router");
const orderItemsRouter = require("./src/modules/orderItems/orderItems.router");
const orderRouter = require("./src/modules/orders/orders.router");
const pricesRouter = require("./src/modules/prices/prices.router");
const productsRouter = require("./src/modules/products/products.router");
const returnItemsRouter = require("./src/modules/returnItems/returnItems.router");
const returnRouter = require("./src/modules/returns/returns.router");
const salesRouter = require("./src/modules/sales/sales.router");
const userManagementRouter = require("./src/modules/userManangement/userManangement.router");

app.use("/analytics", analyticsRouter);
app.use("/auth", authRouter);
app.use("/merchants", merchantRouter);
app.use("/orderItems", orderItemsRouter);
app.use("/orders", orderRouter);
app.use("/prices", pricesRouter);
app.use("/products", productsRouter);
app.use("/returnItems", returnItemsRouter);
app.use("/returns", returnRouter);
app.use("/sales", salesRouter);
app.use("/user", userManagementRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
// app.use(function (err, req, res, next) {
//   // set locals, only providing error in development
//   res.locals.message = err.message;
//   res.locals.error = req.app.get("env") === "development" ? err : {};

//   // render the error page
//   res.status(err.status || 500);
//   res.render("error");
// });

module.exports = app;
