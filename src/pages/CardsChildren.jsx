import { useSelector } from "react-redux";
import { Link, Outlet } from "react-router-dom";
import CardItem from "./CardItem";

function CardsChildren(){
    const cities = useSelector((state)=> state.cities.value);

    return(
        <>
        <Navbar></Navbar>
        <h1 className="page-title">Pagina CardsChildren</h1>
        <div className=" grid-cols-4">
            {cities.map((city) =>(
                <Link to={`/cards-children/${city.id}`} key={city.id}>
                    <CardItem
                    title={city.name}
                    isVisited={city.isVisited}
                    imgURL={city.imgURL}>
                        {city.description}
                    </CardItem>
                </Link>
            ))}
        </div>
        <Outlet/>
        </>
    )
}

export default CardsChildren;