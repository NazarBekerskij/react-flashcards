import { useContext } from "react";
import { CardsContext } from "./context/CardsContext";
import CardItem from "./CardsItem";

function CardList () {
    const {cards} = useContext(CardsContext)

    return (
        <ul>
            {cards.map((item) => (
                <CardItem key={item.id} card={item}/>
            ))}
        </ul>
    )
}

export default CardList