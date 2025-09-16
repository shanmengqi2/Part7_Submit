import { useState } from "react"

export const useField = (type) => {
  const [value, setValue] = useState('')

  const onChange = (event) => {
    setValue(event.target.value)
  }

  const changeValue = (val) => {
    setValue(val)
  }

  const inputProps = {
    type,
    value,
    onChange
  }

  const fieldActions = {
    changeValue
  }

  return {
    ...inputProps,
    ...fieldActions,
    inputProps,
    actions: fieldActions
  }
}