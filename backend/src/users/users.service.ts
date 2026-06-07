import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

    // Создание пользователя (регистрация)
    async create(name: string, email: string, password: string, tag: string): Promise<UserDocument> {
        const existingUser = await this.userModel.findOne({ $or: [{ email }, { tag }] });
        if (existingUser) {
            throw new ConflictException('Email или тег уже занят');
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new this.userModel({ name, email, password: hashedPassword, tag });
        return user.save();
    }

    // Найти по email (для логина)
    async findByEmail(email: string): Promise<UserDocument | null> {
        return this.userModel.findOne({ email });
    }

    // Найти по ID
    async findById(id: string): Promise<UserDocument | null> {
        return this.userModel.findById(id);
    }

    // Найти по тегу (для поиска друзей)
    async findByTag(tag: string): Promise<UserDocument | null> {
        const user = await this.userModel.findOne({ tag });
        if (!user) throw new NotFoundException('Пользователь не найден');
        return user;
    }

    // Обновить данные пользователя
    async update(id: string, data: Partial<{ name: string; email: string; password: string }>): Promise<UserDocument> {
        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }
        const user = await this.userModel.findByIdAndUpdate(id, data, { new: true });
        if (!user) throw new NotFoundException('Пользователь не найден');
        return user;
    }

    // Удалить пользователя
    async remove(id: string): Promise<void> {
        await this.userModel.findByIdAndDelete(id);
    }
}