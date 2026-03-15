
"use client"

import { useState } from "react"

export default function Chatbot(){

const [msg,setMsg]=useState("")
const [chat,setChat]=useState([])

function send(){

setChat([...chat,{user:msg,bot:"AI suggests analyzing market trend before investing."}])
setMsg("")

}

return(

<div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-xl">

<h2 className="text-xl font-bold mb-4">
AI Financial Assistant
</h2>

<div className="h-40 overflow-auto mb-4">

{chat.map((c,i)=>(
<div key={i}>
<b>You:</b> {c.user}
<br/>
<b>AI:</b> {c.bot}
<br/><br/>
</div>
))}

</div>

<input
className="w-full p-2 rounded text-black"
value={msg}
onChange={(e)=>setMsg(e.target.value)}
placeholder="Ask about stocks..."
/>

<button
onClick={send}
className="mt-3 bg-indigo-600 px-4 py-2 rounded"
>
Ask
</button>

</div>

)
}
