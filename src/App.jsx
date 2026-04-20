import './styles/global.css';
import RestaurantHeader from './components/RestaurantHeader';
import CategoryFilter from './components/CategoryFilter';

function App() {
  return (
    <>
      <RestaurantHeader />{' '}
      <main>
        <CategoryFilter />
      </main>
    </>
  );
}

export default App;
