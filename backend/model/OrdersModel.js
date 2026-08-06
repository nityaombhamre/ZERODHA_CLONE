const { model } = require("mongoose");

const {OrdersSchema} = require("../schemas/Ordersschema");

const OrdersModel = new model("order",OrdersSchema);

module.exports={OrdersModel};