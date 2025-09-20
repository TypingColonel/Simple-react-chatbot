import { useState } from "react"
import { getResponse } from "./gemini"

function GiveInput() {
  const [
    state, 
    setState
  ] = useState("Hello")

  const [
    inputText,
    setInputText
  ] = useState("")

  return (
    <div>
      <input type="text" name="" id="int" onChange={(event) => {
        setInputText(event.target.value)
      }} 
      placeholder={inputText}/>
      <br />
      <br />
      <button onClick={
        async () => {
          const response = await getResponse(inputText)
          setState(response != undefined ? response : "")
          setInputText("")
        }
      }>
        Submit
      </button>
      <br />
      <br />
      <p>
        Current display: {state}
      </p>
    </div>
  )
}

export default GiveInput