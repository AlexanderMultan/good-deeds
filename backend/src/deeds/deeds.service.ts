import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Deed, DeedDocument } from './deed.schema';

@Injectable()
export class DeedsService {
    constructor(@InjectModel(Deed.name) private deedModel: Model<DeedDocument>) {}

    // Создать доброе дело
    async create(userId: string, title: string, description: string): Promise<DeedDocument> {
        const deed = new this.deedModel({ userId: new Types.ObjectId(userId), title, description });
        return deed.save();
    }

    // Получить все дела пользователя
    async findAllByUser(userId: string): Promise<DeedDocument[]> {
        return this.deedModel.find({ userId: new Types.ObjectId(userId) });
    }

    // Обновить дело
    async update(id: string, userId: string, title?: string, description?: string): Promise<DeedDocument> {
        const deed = await this.deedModel.findById(id);
        if (!deed) throw new NotFoundException('Дело не найдено');
        if (deed.userId.toString() !== userId) throw new ForbiddenException('Нет доступа');

        if (title) deed.title = title;
        if (description) deed.description = description;
        return deed.save();
    }

    // Удалить дело
    async remove(id: string, userId: string): Promise<void> {
        const deed = await this.deedModel.findById(id);
        if (!deed) throw new NotFoundException('Дело не найдено');
        if (deed.userId.toString() !== userId) throw new ForbiddenException('Нет доступа');
        await this.deedModel.findByIdAndDelete(id);
    }
}