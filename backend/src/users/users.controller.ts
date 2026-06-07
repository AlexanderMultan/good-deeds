import { Controller, Get, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    // Получить свой профиль
    @Get('me')
    @UseGuards(AuthGuard('jwt'))
    getMe(@Request() req) {
        return req.user;
    }

    // Найти пользователя по тегу
    @Get('tag/:tag')
    @UseGuards(AuthGuard('jwt'))
    findByTag(@Param('tag') tag: string) {
        return this.usersService.findByTag(tag);
    }

    // Обновить свой профиль
    @Put('me')
    @UseGuards(AuthGuard('jwt'))
    update(@Request() req, @Body() body: { name?: string; email?: string; password?: string }) {
        return this.usersService.update(req.user._id, body);
    }

    // Удалить свой аккаунт
    @Delete('me')
    @UseGuards(AuthGuard('jwt'))
    remove(@Request() req) {
        return this.usersService.remove(req.user._id);
    }
}