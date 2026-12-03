import Counter from "@/components/ui/Counter";

export default function TestingPage(){
    console.log("Hello from test pate(server)")
    return <div>
            <h2>Server Component Test</h2>
            <Counter />
        </div>
}