import React from "react"
import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"

const Layout: React.FC = () => {
  return (
    <div className="flex h-screen w-screen bg-gray-50 overflow-hidden text-gray-800">
      <Sidebar />
      <div className="flex-1 h-full overflow-hidden relative">
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
