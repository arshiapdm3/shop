import axios from "axios";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`)
            .then(res => setProduct(res.data));
    }, [id]);

    if (!product) return <p className="container">در حال بارگذاری...</p>;

    return (
        <div className="container product-detail">
            <img src={product.image} alt={product.title} />
            <div>
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                <p className="price">${product.price}</p>
            </div>
        </div>
    );
}
