import bcrypt from 'bcryptjs';
import type { UserAccount } from '../../../common/types/domain';
import { NotFoundError } from '../models/domain-errors';

export interface StoredUser extends UserAccount {
  passwordHash: string;
}

export interface UserRepository {
  findByEmail(email: string): Promise<StoredUser>;
  findById(id: string): Promise<StoredUser>;
}

export class InMemoryUserRepository implements UserRepository {
  private readonly users: StoredUser[];

  public constructor() {
    this.users = [
      {
        id: '00000000-0000-4000-8000-000000000001',
        email: 'scientist@nucleus.local',
        role: 'admin',
        passwordHash: bcrypt.hashSync('NucleusPass123', 12)
      }
    ];
  }

  public async findByEmail(email: string): Promise<StoredUser> {
    const user = this.users.find((candidate) => candidate.email === email.toLowerCase());
    if (!user) {
      throw new NotFoundError('User');
    }
    return structuredClone(user);
  }

  public async findById(id: string): Promise<StoredUser> {
    const user = this.users.find((candidate) => candidate.id === id);
    if (!user) {
      throw new NotFoundError('User');
    }
    return structuredClone(user);
  }
}
