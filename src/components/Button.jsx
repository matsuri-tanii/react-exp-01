import React from 'react'

const Button = ({text}) => {
  return (
    <div className="aa">
        {/* この下に目印(prop)を表示します */}
        <button>{text}</button>
        {/* この上に目印(prop)を表示します */}
    </div>
  )
}

export default Button