import './App.css'
import CardItem from './components/CardItem'
import CardForm from './components/CardForm'
import Example from './components/Example'
import { useSelector } from 'react-redux'

function App() {
  const cities = useSelector((state) => state.cities.value);

  return (
    <>
    <Navbar></Navbar>
      <Example />

      <CardForm />

      <div className="cards-grid">
        {cities.map((city) => (
          <CardItem
            key={city.id}
            title={city.name}
            isVisited={city.isVisited}
            imgURL={city.imgURL}
          >
            {city.description}
          </CardItem>
        ))}
      </div>
    </>
  );
}

export default App;