import Link from 'next/link'
import React from 'react'

const aboutNotFound = () => {
  return (
    <div>
      <h1>This Page is <strong>About</strong> not-found.</h1>
      <Link href="/">Go to a Home-Page</Link>
    </div>
  )
}

export default aboutNotFound
