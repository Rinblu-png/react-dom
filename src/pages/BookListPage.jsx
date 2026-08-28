import React from 'react'
import books from '../data/books'
import BookCard from '../components/BookCard'

const BookListPage = () => {
  return (
    <div>
            <h2>รายการหนังสือ</h2>
            <div>
                {books.map((book) => (
                    <div key={book.id}>
                        <BookCard title={book.title} author={book.author} />
                    </div>
                ))}
            </div>
    </div>
  )
}

export default BookListPage