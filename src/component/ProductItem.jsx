import Counter from "./Counter";
export default function ProductItem({ name, price, setData, id, data }) {
    console.log("ProductItem props:", { name, price, id });
    function deleteItem(id) {
        setData(
            data.filter(item => {
                if (item.id != id) {
                    return true
                }
            })
        )
    }
    return (
        <div className="flex flex-col text-white-500 border border-red-500 p-5 text-2xl" onDoubleClick={() => deleteItem(id)}>
            <span>{name}</span>
            <span className="mt-1 mb-3">price:{price}</span>
            <Counter
                deleteItem={deleteItem}
                id={id}

            />
        </div>
    )
}