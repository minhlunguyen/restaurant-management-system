'use strict'

export interface PaginatePayload {
  page: number
  limit: number
  all?: boolean
}
export interface Paging {
  limit: number
  orderBy?: string
  asc?: boolean
  offset: number
}

export interface PaginateResultQuery {
  data: Array<object>
  paginate: Object
  other: Object
}
export interface KeyValue {
  [key: string]: any
}
