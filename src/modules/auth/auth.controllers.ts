import { Controller, Get, Post, Patch } from "@nestjs/common";
import { AuthService } from "./auth.service";
@Controller('auth')

export class AuthController {
    constructor(private readonly authService: AuthService) { }
    @Get()
    getHello(): string {
        return this.authService.getHello()
    }


    @Post('register')
    registerUser(): string {
        return 'User registration endpoint';
    }


}