/**
 * ============================================================
 * features/users/types/index.ts — Users Feature Types
 * ============================================================
 * Types khusus untuk fitur manajemen users.
 * Contoh: UserFilters, UserTableColumn, dll.
 * ============================================================
 */

export interface UserFilters {
  search: string
  role: string
  status: string
  page: number
  pageSize: number
}

export interface UserListItem {
  id: string
  name: string
  email: string
  role: string
  status: string
  createdAt: string
}
