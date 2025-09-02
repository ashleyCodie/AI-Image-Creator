import { useState, useEffect } from "react"
import axios from "axios"

function App() {
  // /:inputs/:negative_prompt/:guidance_scale
  const [ inputs, setInputs ] = useState("")
  const [ negativePrompt, setNegativePrompt ] = useState("")
  const [ guidanceScale, setGuidanceScale ] = useState("")

  // const server = "http://localhost:3030"
  const server = "http://192.168.1.100:8081/image/"

  // useEffect(() => {
  //   axios.get(`http://localhost:3030/a%20mountain%20landscape%20with%20a%20snow%20covered%20mountain%20in%20the%20distance%20a%20sunrice%20behind%20it/3d,%20cartoon,%20anime,%20(deformed%20eyes,%20nose,%20ears,%20nose),%20bad%20anatomy,%20ugly,%20blurry/8.5`)
  //     .then(res => {
  //       console.log(res)
  //     })
  // }, [])

  const handleInputs = (e) => {
    setInputs(e.target.value)
  }

  const handleNegativePrompt = (e) => {
    setNegativePrompt(e.target.value)
  }

  const handleGuidanceScale = (e) => {
    setGuidanceScale(e.target.value)
  }

  // Submit, get image
  const handleSubmit = (e) => {
    // Prevent default behavior of submitting HTML form and refreshing page
    e.preventDefault()
    console.log(inputs, negativePrompt, guidanceScale)
    // console.log(`${server}/${inputs}/${negativePrompt}/${guidanceScale}`)
    axios.get(`${server}/${inputs}/${negativePrompt}/${guidanceScale}`)
      .then(res => {
        console.log(res)
      })
  }

  return (
    <div>
      <form>
        <div>
          <label htmlFor="inputs">Inputs:
            <input id="inputs" value={inputs} onChange={handleInputs} />
          </label>
        </div>
        <div>
          <label htmlFor="negative-prompt">Negative Prompt:
            <input id="negative-prompt" value={negativePrompt} onChange={handleNegativePrompt} />
          </label>
        </div>
        <div>
          <label htmlFor="guidance-scale">Guidance Scale:
            <input id="guidance-scale" value={guidanceScale} onChange={handleGuidanceScale} />
          </label>
        </div>
        <button type="submit" onClick={handleSubmit}>Get Image</button>
      </form>
    </div>
  );
}

export default App;
