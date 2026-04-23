import './styles/global.css';
import './styles/modal.css';
import RestaurantHeader from './components/RestaurantHeader';
import CategoryFilter from './components/CategoryFilter';
import RestaurantList from './components/RestaurantList';
import RestaurantInfoModal from './components/RestaurantInfoModal';
import { useEffect, useState } from 'react';
import restaurants from './data/restaurants';

function App() {
  const [category, setCategory] = useState('전체');
  const filteredRestaurants =
    category === '전체'
      ? restaurants
      : restaurants.filter((restaurant) => restaurant.category === category);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewId, setViewId] = useState(null);
  const [restaurantDetail, setRestaurantDetail] = useState({});

  useEffect(() => {
    const isModalOpen = viewId !== null;
    if (isModalOpen) {
      const detail = restaurants.find((restaurant) => restaurant.id === viewId);
      setRestaurantDetail(detail);
    }
    setIsModalOpen(isModalOpen);
  }, [viewId]);

  return (
    <>
      <RestaurantHeader />
      <main>
        <CategoryFilter category={category} onChangeCategory={setCategory} />
        <RestaurantList
          restaurants={filteredRestaurants}
          setViewId={setViewId}
        />
      </main>
      <aside>
        {isModalOpen && (
          <RestaurantInfoModal
            restaurantDetail={restaurantDetail}
            setViewId={setViewId}
          />
        )}
      </aside>
    </>
  );
}

export default App;
