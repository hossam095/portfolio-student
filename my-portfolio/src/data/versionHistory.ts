export interface VersionHistoryItem {
  version: string
  date: string
  changes: string[]
}

export const versionHistory: VersionHistoryItem[] = [
  {
    version: "1.0.0",
    date: "2026-07-12",
    changes: ["Initial release"],
  },
]
