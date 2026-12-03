import Link from "next/link"
import { products } from "@/lib/products"
import { notFound } from "next/navigation";

export default async function ProductPage({params}){
    const {id} = await params;
    const product = products.find((p) => p.id == Number(id));
    if(!product){
        notFound();
    }

    return (
        <div>{product.name}</div>
    )
}