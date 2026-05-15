import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';
import type { LoginInput } from '../../../common/schemas/auth';
import type { UserAccount } from '../../../common/types/domain';
import { AuthenticationError } from '../models/domain-errors';
import type { UserRepository } from '../repositories/user-repository';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  user: UserAccount;
}

interface JwtClaims {
  sub: string;
  email: string;
  role: UserAccount['role'];
}

export class AuthService {
  public constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtSecret: string
  ) {}

  public async login(input: LoginInput): Promise<AuthTokens> {
    try {
      const storedUser = await this.userRepository.findByEmail(input.email);
      const hasValidPassword = await bcrypt.compare(input.password, storedUser.passwordHash);
      if (!hasValidPassword) {
        throw new AuthenticationError();
      }
      const user = { id: storedUser.id, email: storedUser.email, role: storedUser.role };
      return {
        accessToken: this.signToken(user, '15m'),
        refreshToken: this.signToken(user, '7d'),
        user
      };
    } catch {
      throw new AuthenticationError();
    }
  }

  public verifyAccessToken(token: string): UserAccount {
    const decoded = jwt.verify(token, this.jwtSecret) as JwtClaims;
    return {
      id: decoded.sub,
      email: decoded.email,
      role: decoded.role
    };
  }

  private signToken(user: UserAccount, expiresIn: SignOptions['expiresIn']): string {
    return jwt.sign({ email: user.email, role: user.role }, this.jwtSecret, {
      subject: user.id,
      expiresIn,
      issuer: 'nucleus-os'
    });
  }
}
