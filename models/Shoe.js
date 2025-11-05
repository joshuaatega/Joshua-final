module.exports = (sequelize, DataTypes) => {
  const Shoe = sequelize.define('Shoe', {
    model_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    brand: {
      type: DataTypes.STRING,
      allowNull: false
    },
    price: {
      type: DataTypes.STRING,
      allowNull: false
    },
    stock_quantity: {
      type: DataTypes.STRING,
      allowNull: false
    },
    color: {
      type: DataTypes.STRING,
      allowNull: false
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: false
    },
    material: {
      type: DataTypes.STRING,
      allowNull: false
    },
  });

  Shoe.associate = models => {
    Shoe.belongsTo(models.Category, {
      foreignKey: 'category_id',
    });
    Shoe.hasMany(models.OrderItem, {
      foreignKey: 'shoe_id',
    });
  };

  return Shoe;
};
