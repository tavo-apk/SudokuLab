/**
 * Generic repository contract for data access operations.
 * Implementations live in the infrastructure layer of each feature.
 *
 * @typeParam T - Entity type managed by the repository
 */
export interface Repository<T> {
  /** Retrieves all entities */
  findAll(): Promise<T[]>
  /** Retrieves a single entity by identifier */
  findById(id: string): Promise<T | null>
  /** Persists a new entity */
  create(entity: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<T>
  /** Updates an existing entity */
  update(id: string, entity: Partial<T>): Promise<T>
  /** Removes an entity by identifier */
  delete(id: string): Promise<void>
}
