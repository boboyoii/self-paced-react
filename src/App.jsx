import './styles/global.css';
import './styles/modal.css';
import RestaurantHeader from './components/RestaurantHeader';
import CategoryFilter from './components/CategoryFilter';
import RestaurantList from './components/RestaurantList';
import RestaurantAddModal from './components/RestaurantAddModal';
import RestaurantInfoModal from './components/RestaurantInfoModal';
import { useState } from 'react';
import restaurants from './data/restaurants';

function App() {
  const [category, setCategory] = useState('전체');
  const filteredRestaurants =
    category === '전체'
      ? restaurants
      : restaurants.filter((restaurant) => restaurant.category === category);

  return (
    <>
      <RestaurantHeader />
      <main>
        <CategoryFilter category={category} onChangeCategory={setCategory} />
        <RestaurantList restaurants={filteredRestaurants} />
      </main>
      <aside>
        <RestaurantInfoModal />
        <RestaurantAddModal />
      </aside>
    </>
  );
}

export default App;
