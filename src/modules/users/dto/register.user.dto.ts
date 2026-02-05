import { IsEmail, IsNotEmpty, IsOptional, MinLength } from "class-validator";

export class RegisterUserDto {

    @IsNotEmpty()
    name: string;

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @MinLength(6)
    password: string;

    @IsOptional()
    phone?: string;

    @IsOptional()
    address?: string;

    @IsOptional()
    avatarUrl?: string;

    @IsNotEmpty()
    role: string;
}