import '../styles/list.css';
import RestaurantItem from './RestaurantItem';

function RestaurantList({ restaurants }) {
  return (
    <section className="restaurant-list-container">
      <ul className="restaurant-list">
        {restaurants.map(({ id, category, name, description }) => {
          return (
            <RestaurantItem
              key={id}
              id={id}
              category={category}
              name={name}
              description={description}
            />
          );
        })}
      </ul>
    </section>
  );
}

export default RestaurantList;
