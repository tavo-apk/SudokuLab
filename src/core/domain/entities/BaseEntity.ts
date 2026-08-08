/**
 * Base entity interface for domain models.
 * All domain entities should extend this contract.
 */
export interface BaseEntity {
  /** Unique identifier */
  id: string
  /** Creation timestamp (ISO 8601) */
  createdAt: string
  /** Last update timestamp (ISO 8601) */
  updatedAt: string
}
