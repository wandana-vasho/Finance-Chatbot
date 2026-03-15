
import StockChart from "../components/StockChart";
import Chatbot from "../components/Chatbot";

export default function Home() {

return (

<div className="min-h-screen flex flex-col items-center justify-center p-10">

<h1 className="text-4xl font-bold mb-10">
AI Finance Intelligence Dashboard
</h1>

<div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">

<StockChart />

<Chatbot />

</div>

</div>

)
}
