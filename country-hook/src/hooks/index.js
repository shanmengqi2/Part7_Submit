import { useState } from "react"
import axios from "axios"

export const useCountry = (name) => {
  const [country, setCountry] = useState(null)

  const fetchCountry = async (name) => {
    try {
      const response = await axios.get(`https://studies.cs.helsinki.fi/restcountries/api/name/${name}`)
      setCountry({ found: true, data: response.data[0] })
    } catch (error) {
      setCountry({ found: false })
    }
  }

  return { country, fetchCountry }
}



// https://studies.cs.helsinki.fi/restcountries/api/name/finland