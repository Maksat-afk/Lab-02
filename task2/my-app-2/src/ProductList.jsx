import Card from "./Card";

function ProductList() {
    const products = [
        { id: 1, name: "Widget", price: 9.99 },
        { id: 2, name: "Gadget", price: 19.99 },
        { id: 3, name: "Thingamajig", price: 14.99 },
    ];

    return (
        <>
            {products.map(product => (
                <Card key={product.id} title={product.name}>
                    <p>Price: ${product.price}</p>
                </Card>
            ))}
        </>
    );
}

export default ProductList;