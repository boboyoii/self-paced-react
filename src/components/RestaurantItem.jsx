import { CATEGORY } from '../constants/category';

function RestaurantItem({ restaurant, onClickItem }) {
  const currentCategory = CATEGORY[restaurant.category];
  const handleClick = () => {
    onClickItem(restaurant);
  };

  return (
    <li className="restaurant" onClick={handleClick}>
      <div className="restaurant__category">
        <img
          src={currentCategory.ICON}
          alt={currentCategory.LABEL}
          className="category-icon"
        />
      </div>
      <div className="restaurant__info">
        <h3 className="restaurant__name text-subtitle">{restaurant.name}</h3>
        <p className="restaurant__description text-body">
          {restaurant.description}
        </p>
      </div>
    </li>
  );
}

export default RestaurantItem;
