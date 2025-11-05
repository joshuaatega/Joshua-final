module.exports = (sequelize, DataTypes) => {
  const OrderItem = sequelize.define('OrderItem', {
    quantity: {
      type: DataTypes.STRING,
      allowNull: false
    },
    price: {
      type: DataTypes.STRING,
      allowNull: false
    },
    price: {
      type: DataTypes.STRING,
      allowNull: false
    },
    size: {
      type: DataTypes.STRING,
      allowNull: false
    },
  });

  OrderItem.belongsTo(Order, { forignKey: 'order_id' });
  OrderItem.belongTo(ShoeModel, {foreignKey: 'shoe_id' });

  return OrderItem;
};