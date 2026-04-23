import '../styles/list.css';
import RestaurantItem from './RestaurantItem';

function RestaurantList({ restaurants, setViewId }) {
  const clickItem = (e) => {
    const li = e.target.closest('li');
    if (!li) return;

    setViewId(li.dataset.id);
  };

  return (
    <section className="restaurant-list-container">
      <ul className="restaurant-list" onClick={clickItem}>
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
