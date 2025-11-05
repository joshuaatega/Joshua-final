const Customer = require("./Customer");

module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    order_date: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false
    },
    total_amount: {
      type: DataTypes.STRING,
      allowNull: false
    },

  }, {
    tableName: 'orders',
    timestamps: false
  });

  Order.associate = (models) => {
    Order.belongsTo(models.Customer, {
      foreignKey: 'customer_id'
    });
    Order.hasMany(models.OrderItem, {
      foreignKey: 'order_id'
    });
  };

  return Order;
};