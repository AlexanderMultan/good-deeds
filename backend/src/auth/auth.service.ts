import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) {}

    // Регистрация
    async register(name: string, email: string, password: string, tag: string) {
        const user = await this.usersService.create(name, email, password, tag);
        const token = this.jwtService.sign({ id: user._id });
        return { token, user: { id: user._id, name: user.name, email: user.email, tag: user.tag } };
    }

    // Логин
    async login(email: string, password: string) {
        const user = await this.usersService.findByEmail(email);
        if (!user) throw new UnauthorizedException('Неверный email или пароль');

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) throw new UnauthorizedException('Неверный email или пароль');

        const token = this.jwtService.sign({ id: user._id });
        return { token, user: { id: user._id, name: user.name, email: user.email, tag: user.tag } };
    }
}