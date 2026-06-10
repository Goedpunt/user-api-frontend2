export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResult {
  data: User[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
