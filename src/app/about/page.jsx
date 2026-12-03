import Link from "next/link"

export default function Page(){
    return (
        <div>
            <h1 className="text-bold">About Page</h1>
            <Link className="underline text-blue-600" href="/">Back to home</Link>
        </div>
    )
}