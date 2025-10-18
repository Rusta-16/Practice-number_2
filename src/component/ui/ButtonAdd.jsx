export default function ButtonAdd({ setData, data }) {
    function addItem() {
        const userPrompt = prompt('Введите данные формате: Название Цена')
        checkPrompt(userPrompt)
        function checkPrompt(userPrompt) {
            if (userPrompt === null) {
                return
            }
            if (userPrompt === "") {
                alert('Введите данные')
                return
            }

            let parts = userPrompt.split(" ")
            let name = parts[0]
            let price = Number(parts[1])
            if (parts.length < 2 || isNaN(price)) {
                alert('Некоректное значение')
                return
            }
            setData([
                ...data,
                { id: Math.random() + Date.now(), name: name, price: price }
            ])
        }
    }
    return (
        <div>
            <button className="m-5" onClick={() => addItem()}>Добавить новый товар</button>
        </div>
    )
}