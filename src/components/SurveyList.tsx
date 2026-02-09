import React, { useEffect, useState } from "react"
import { TSurveyViewData } from "../types/api.type"
import { surveyDataService } from "../services/survey-data.service"
import surveyConfig from "../configs/survey-configs.json"

const SurveyList: React.FC = () => {
  const [data, setData] = useState<TSurveyViewData | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      const result = await surveyDataService.fetchSurveyData(1, 10)
      setData(result)
    } catch (err) {
      setError("Failed to fetch survey data")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-main-cl"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full text-red-500">
        <p>{error}</p>
      </div>
    )
  }

  if (!data || !data.questions || data.questions.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>No survey data available.</p>
      </div>
    )
  }

  const renderSurveyGroups = (
    groups: (typeof surveyConfig.events)[0]["groups"],
    eventName: string,
  ) => {
    return groups.map((group) => {
      const groupData =
        (data?.questions || []).filter((item) => item.event_name === eventName) || []

      if (groupData.length === 0) return null

      return (
        <div key={group.group_name} className="mb-6 last:mb-0">
          <h3 className="text-lg font-semibold text-main-cl mb-3 pl-2 border-l-4 border-main-cl">
            {group.group_title}
          </h3>
          <div className="space-y-3">
            {groupData.map((item, index) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="font-medium text-gray-800 mb-2">
                  <span>{index + 1}</span>
                  <span>) </span>
                  <span>{item.question || "Unknown Question"}</span>
                </div>
                <div className="text-gray-600 bg-gray-100 p-2 rounded">
                  {item.selected_options.map((opt) => opt.label).join(", ") || "No Answer"}
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    })
  }

  const handleRefresh = () => {
    fetchData()
  }

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-6">
      <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-200">
        <h1 className="flex gap-2 items-center text-2xl font-bold text-gray-800 w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-chart-column-big-icon lucide-chart-column-big w-6 h-6"
          >
            <path d="M3 3v16a2 2 0 0 0 2 2h16" />
            <rect x="15" y="5" width="4" height="12" rx="1" />
            <rect x="7" y="8" width="4" height="9" rx="1" />
          </svg>
          <span>Thống kê khảo sát</span>
        </h1>
        <button
          disabled={loading}
          onClick={handleRefresh}
          className={`${loading ? "cursor-not-allowed opacity-50 animate-spin" : "cursor-pointer"} p-2 rounded-full mobile-touch bg-main-cl text-white`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-refresh-ccw-icon lucide-refresh-ccw w-6 h-6"
          >
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
            <path d="M16 16h5v5" />
          </svg>
        </button>
      </div>
      <div className="grid gap-8 grid-cols-2">
        {surveyConfig.events.map((event) => (
          <div key={event.event_name} className="bg-pink-50 rounded-xl p-4 border border-pink-400">
            <h2 className="text-xl font-bold text-dark-main-cl mb-4 pb-2 border-b border-gray-300">
              {event.event_title}
            </h2>
            {renderSurveyGroups(event.groups, event.event_name)}
          </div>
        ))}
      </div>
    </div>
  )
}

export default SurveyList
