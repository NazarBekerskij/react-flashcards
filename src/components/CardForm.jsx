import { useState, useContext } from "react";
import { CardsContext } from "./context/CardsContext";
import { nanoid } from "nanoid";


function CardForm() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

   const {cards, setCards} = useContext(CardsContext)

   const handleSubmit = (e) => {
    e.preventDefault();

    if(question.trim() === "" || answer.trim() === ""){
        return
    }

    const newCard = {
        id: nanoid(),
        question: question.trim(),
        answer: answer.trim(),
    }

    setCards([...cards, newCard])

    setQuestion("")
    setAnswer("")

   }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Запитання
        <input 
        type="text" 
        placeholder="Що таке UseContext" 
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
        />
      </label>

      <label>
        Відповідь
        <textarea 
        placeholder="Напишіть відповідь" 
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
        />
      </label>

      <button type="submit">Додати картку</button>
    </form>
  );
}

export default CardForm;
