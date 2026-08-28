import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <nav>
        <Link to="/">หน้าแรก</Link> | {' '}
        <Link to="/infor">หน้าสารสนเทศ</Link> | {' '}
        <Link to="/about">หน้าเกี่ยวกับ</Link> | {' '}
        <Link to="/books">หน้าหนังสือ</Link>
      </nav>
    </div>
  )
}

export default Navbar