export interface SurveyGroup {
  group_name: string
  group_title: string
}

export interface SurveyEvent {
  event_name: string
  event_title: string
  groups: SurveyGroup[]
}

export interface SurveyConfig {
  events: SurveyEvent[]
}
