import './styles/global.css';
import RestaurantHeader from './components/RestaurantHeader';
import CategoryFilter from './components/CategoryFilter';
import restaurants from './data/restaurants.json';
import RestaurantList from './components/RestaurantList';

function App() {
  return (
    <>
      <RestaurantHeader />
      <main>
        <CategoryFilter />
        <RestaurantList restaurants={restaurants} />
      </main>
    </>
  );
}

export default App;
