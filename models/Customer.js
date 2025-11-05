module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define('Customer', {
    first_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false
    },
  });
    

  Customer.associate = (models) => {
    Customer.hasMany(models.Order)
  };

  return Customer;
};
