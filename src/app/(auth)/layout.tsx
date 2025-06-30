"use client"

import { ReactNode } from "react"

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 ">
      <div className="w-full  bg-white rounded-lg shadow-lg">
        {children}
      </div>
    </div>
  )
}

export default Layout
