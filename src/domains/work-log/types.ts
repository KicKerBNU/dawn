export interface WorkLogDraft {
  date: string
  hours: number
  painPoints: string
  learned: string
  notes: string
}

export interface WorkLog extends WorkLogDraft {
  id: string
  createdAt: string
  updatedAt: string
}
