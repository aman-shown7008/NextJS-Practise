import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div className="aboutTeacher">
        <h1>This is a Teacher-About Sec</h1>
        <Link href="/about">Go to About-Sec</Link>
    </div>
  )
}

export default page;