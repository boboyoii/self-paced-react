import '../styles/list.css';
import RestaurantItem from './RestaurantItem';

function RestaurantList({ restaurants, onClickItem }) {
  return (
    <section className="restaurant-list-container">
      <ul className="restaurant-list">
        {restaurants.map((restaurant) => {
          return (
            <RestaurantItem
              key={restaurant.id}
              restaurant={restaurant}
              onClickItem={onClickItem}
            />
          );
        })}
      </ul>
    </section>
  );
}

export default RestaurantList;
