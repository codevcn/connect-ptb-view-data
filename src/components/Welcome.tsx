import React from "react"

const Welcome: React.FC = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-linear-to-br from-white to-superlight-main-cl">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full border border-light-main-cl">
        <h1 className="text-3xl font-bold text-main-cl mb-4">Welcome back!</h1>
        <p className="text-gray-600 mb-6">
          Select a tab from the sidebar to view statistics and manage your dashboard.
        </p>
        <div className="w-16 h-1 bg-main-cl mx-auto rounded-full"></div>
      </div>
    </div>
  )
}

export default Welcome
