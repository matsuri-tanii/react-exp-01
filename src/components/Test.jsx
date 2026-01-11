// rafce と入力後にタブキーを押す

import React from 'react'

//毎回propsと書くのは面倒なので(props)の代わりに({ gs, age, zz, bb })と表記しても良い
//その場合は下のprops.は削除する
const Test = ({ gs, age, zz, bb }) => {
  return (
    <>
        <div>{gs}</div>
        <p>{age}</p>
        <p>{zz}</p>
        <h1>{bb}</h1>
    </>
  )
}

export default Test