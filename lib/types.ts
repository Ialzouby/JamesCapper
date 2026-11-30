export type WorkKind = "d" | "p" | "r"

export type Work = {
  title: string
  kind: WorkKind
  width: number
  height: number
  cover?: boolean
}

export type Division = {
  slug: string
  name: string
  code: string
}
