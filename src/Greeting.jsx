import React from 'react'

export default function Greeting(props) {
  return (
    <div>
      <p><b>Hello {props.fn},Your  age is {props.age}?</b></p>
      <p><b>Hello {props.fn},Your  favcolor is {props.favcolor}?</b></p>

    </div>
  )
}
