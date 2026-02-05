import { Body, Controller, Post } from "@nestjs/common";
import { RegisterUserDto } from "./dto/register.user.dto";
import { UsersService } from "./users.services";
@Controller("users")

export class UsersController {

    constructor(readonly userService: UsersService) { }

    @Post("register")
    async registerUser(@Body() body: RegisterUserDto) {
        const savedUsersData = await this.userService.create(body)
        return savedUsersData;
    }
}


