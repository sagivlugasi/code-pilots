import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtService {
  sign(payload: any): string {}
}
