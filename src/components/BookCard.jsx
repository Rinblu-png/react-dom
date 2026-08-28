import React from 'react'

const BookCard = (props) => {
  return (
    <div>
        <h5>{props.title}</h5>
        <p>{props.author}</p>
    </div>
  )
}

export default BookCard