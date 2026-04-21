import './styles/global.css';
import './styles/modal.css';
import RestaurantHeader from './components/RestaurantHeader';
import CategoryFilter from './components/CategoryFilter';
import restaurants from './data/restaurants.json';
import RestaurantList from './components/RestaurantList';
import RestaurantAddModal from './components/RestaurantAddModal';
import RestaurantInfoModal from './components/RestaurantInfoModal';
import { useState } from 'react';

function App() {
  const [category, setCategory] = useState('전체');

  return (
    <>
      <RestaurantHeader />
      <main>
        <CategoryFilter category={category} onChangeCategory={setCategory} />
        <RestaurantList restaurants={restaurants} />
      </main>
      <aside>
        <RestaurantInfoModal />
        <RestaurantAddModal />
      </aside>
    </>
  );
}

export default App;
