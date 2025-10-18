import ProductItem from "./ProductItem";
export default function ProductList({ data, setData }) {
    return (
        <div className="flex gap-x-10 ">
            {
                data.map((item) => (
                    <ProductItem
                        key={item.id}
                        name={item.name}
                        price={item.price}
                        id={item.id}
                        setData={setData}
                        data={data}
                    />
                ))
            }

        </div>
    )

}