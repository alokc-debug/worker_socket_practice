import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserPayload } from './interfaces/create.user.interfaces';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async findAll(): Promise<User[]> {
    return await this.userRepository.find();
  }

  async create(userData: CreateUserPayload): Promise<any> {
    if (await this.isalreadyRegistered(userData.email)) {
      console.log()

      return { message: 'User already registered with that email id ' };

    }
    const newUser = this.userRepository.create(userData);
    return await this.userRepository.save(newUser);
  }


  private async isalreadyRegistered(email: string): Promise<boolean> {
    const user = await this.userRepository.findOne({ where: { email } });
    return !!user;
  }
}