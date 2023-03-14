import React from 'react'

export default function PageLayout({children}) {
  

  return (
    <>
      <div className="lg:px-24 xl:px-32 px-5">
        <div className="container mx-auto py-7">{children}</div>
      </div>
    </>
  )
}
