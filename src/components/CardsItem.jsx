function CardItem({ card }) {
  return (
    <li>
      <h3>{card.question}</h3>
      <p>{card.answer}</p>
    </li>
  )
}

export default CardItem;
