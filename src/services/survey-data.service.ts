import { apiClient } from "../configs/api.config"
import { TSurveyViewData } from "../types/api.type"

class SurveyDataService {
  async fetchSurveyData(page: number, pageSize: number): Promise<TSurveyViewData> {
    try {
      const response = await apiClient.get<TSurveyViewData>(`/survey/questions`, {
        params: { page, pageSize },
      })
      return response.data
    } catch (error) {
      console.error(">>> Error fetching survey data:", error)
      throw error
    }
  }
}

export const surveyDataService = new SurveyDataService()
