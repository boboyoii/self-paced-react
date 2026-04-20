import './styles/global.css';
import './styles/modal.css';
import RestaurantHeader from './components/RestaurantHeader';
import CategoryFilter from './components/CategoryFilter';
import restaurants from './data/restaurants.json';
import RestaurantList from './components/RestaurantList';
import RestaurantInfoModal from './components/RestaurantInfoModal';

function App() {
  return (
    <>
      <RestaurantHeader />
      <main>
        <CategoryFilter />
        <RestaurantList restaurants={restaurants} />
      </main>
      <aside>
        <RestaurantInfoModal />
      </aside>
    </>
  );
}

export default App;
