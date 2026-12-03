import Link from "next/link"
import { products } from "@/lib/products"

export default function Page(){
    return (<div>
        <h2>Products:</h2>       
        {products.map((pro) => (
            <div key={pro.id}><Link href={`/products/${pro.id}`}>{pro.name}</Link></div>
        ))}
    </div>)
}