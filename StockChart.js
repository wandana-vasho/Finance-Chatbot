
"use client"

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
PointElement,
LineElement,
Title,
Tooltip,
Legend
} from "chart.js"

import { Line } from "react-chartjs-2"

ChartJS.register(
CategoryScale,
LinearScale,
PointElement,
LineElement,
Title,
Tooltip,
Legend
)

export default function StockChart(){

const data = {
labels:["Jan","Feb","Mar","Apr","May","Jun"],

datasets:[
{
label:"Stock Prediction",
data:[120,150,140,170,200,230],
borderColor:"#4F46E5",
tension:0.4
}
]
}

return(

<div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-xl">

<h2 className="text-xl font-bold mb-4">
Stock Prediction
</h2>

<Line data={data}/>

</div>

)
}
