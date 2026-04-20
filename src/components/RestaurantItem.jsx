import { CATEGORY } from '../constants/category';

function RestaurantItem({ id = { id }, category, name, description }) {
  const currentCategory = CATEGORY[category];

  return (
    <li className="restaurant" id={`restaurant-${id}`}>
      <div className="restaurant__category">
        <img
          src={currentCategory.ICON}
          alt={currentCategory.LABEL}
          className="category-icon"
        />
      </div>
      <div className="restaurant__info">
        <h3 className="restaurant__name text-subtitle">{name}</h3>
        <p className="restaurant__description text-body">{description}</p>
      </div>
    </li>
  );
}

export default RestaurantItem;
