import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { DeedsService } from './deeds.service';

@Controller('deeds')
export class DeedsController {
    constructor(private deedsService: DeedsService) {}

    @Post()
    @UseGuards(AuthGuard('jwt'))
    create(@Request() req, @Body() body: { title: string; description: string }) {
        return this.deedsService.create(req.user._id.toString(), body.title, body.description);
    }

    @Get()
    @UseGuards(AuthGuard('jwt'))
    findMy(@Request() req) {
        return this.deedsService.findAllByUser(req.user._id.toString());
    }

    @Get('user/:userId')
    @UseGuards(AuthGuard('jwt'))
    findByUser(@Param('userId') userId: string) {
        return this.deedsService.findAllByUser(userId);
    }

    @Put(':id')
    @UseGuards(AuthGuard('jwt'))
    update(@Request() req, @Param('id') id: string, @Body() body: { title?: string; description?: string }) {
        return this.deedsService.update(id, req.user._id.toString(), body.title, body.description);
    }

    @Delete(':id')
    @UseGuards(AuthGuard('jwt'))
    remove(@Request() req, @Param('id') id: string) {
        return this.deedsService.remove(id, req.user._id.toString());
    }
}