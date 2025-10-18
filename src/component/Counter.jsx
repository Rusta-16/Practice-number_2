import { useEffect, useState } from "react";
export default function Counter({ id, deleteItem }) {
    const [number, setNumber] = useState(1)

    function increment() {
        if (number < 25) {
            setNumber(number + 1)
        }
    }
    function decrement() {
        if (number > 0) {
            setNumber(number - 1)
        }
    }

    useEffect(() => {
        if (number == 0) {
            console.log("Удаляю элемент с id:", id);
            deleteItem(id)
        }
    }, [number])

    return (
        <div className="flex-row">
            <button onClick={() => increment()}>+</button>
            <span className="m-3">{number}</span>
            <button onClick={() => decrement()}>-</button>
        </div>
    )
}