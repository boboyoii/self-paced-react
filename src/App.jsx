import './styles/global.css';
import './styles/modal.css';
import RestaurantHeader from './components/RestaurantHeader';
import CategoryFilter from './components/CategoryFilter';
import RestaurantList from './components/RestaurantList';
import RestaurantInfoModal from './components/RestaurantInfoModal';
import { useState } from 'react';
import restaurants from './data/restaurants';

function App() {
  const [category, setCategory] = useState('전체');
  const filteredRestaurants =
    category === '전체'
      ? restaurants
      : restaurants.filter((restaurant) => restaurant.category === category);

  const [isDetailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const openDetailModal = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setDetailModalOpen(true);
  };
  const closeDetailModal = () => {
    setSelectedRestaurant(null);
    setDetailModalOpen(false);
  };

  return (
    <>
      <RestaurantHeader />
      <main>
        <CategoryFilter category={category} onChangeCategory={setCategory} />
        <RestaurantList
          restaurants={filteredRestaurants}
          onClickItem={openDetailModal}
        />
      </main>
      <aside>
        {isDetailModalOpen && (
          <RestaurantInfoModal
            restaurant={selectedRestaurant}
            onClose={closeDetailModal}
          />
        )}
      </aside>
    </>
  );
}

export default App;
