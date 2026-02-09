import { ESurveyOptionType } from "./enums"

export type TSurveyOption = {
  label: string
  type: ESurveyOptionType
}

export type TSurveyQuestionAnswer = {
  id: number
  question: string
  event_name: string
  selected_options: TSurveyOption[]
}

export type TSurveyViewData = {
  questions: TSurveyQuestionAnswer[]
}
