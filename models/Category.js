module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
    category_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false
    },

  });

  Category.associate = (models) => {
    Category.hasMany(models.Shoe, {
      foreignKey: 'category_id'
    });
  };

  return Category;
};