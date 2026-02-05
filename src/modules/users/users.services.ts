import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserPayload } from './interfaces/create.user.interfaces';
import { Worker } from 'worker_threads';
import { ICreateWorkerPayload } from './interfaces/crypto.worker.interface';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return await this.userRepository.find();
  }

  async create(userData: CreateUserPayload): Promise<any> {
    if (await this.isalreadyRegistered(userData.email)) {
      console.log();
      return { message: 'User already registered with that email id ' };
    }

    const passwordHash = await this.workerMethod({
      data: userData.password,
      salt: '10',
    });

    userData.password = passwordHash as string;
    const newUser = this.userRepository.create(userData);
    return await this.userRepository.save(newUser);
  }

  private async isalreadyRegistered(email: string): Promise<boolean> {
    const user = await this.userRepository.findOne({ where: { email } });
    return !!user;
  }

  private workerMethod(workerPayload: ICreateWorkerPayload) {
    return new Promise((resolve, reject) => {
      const pathName = `${__dirname}/../../core/workers/crypto.workers.js`;
      
      const hashWorker = new Worker(pathName, {
        workerData: { salt: workerPayload.salt, data: workerPayload.data },
      });

      hashWorker.on('message', (hashedData: string) => {
        resolve(hashedData);
      });

      hashWorker.on('error', (error) => {
        console.error('Worker error:', error);
        reject(error);
      });

      hashWorker.on('exit', (code) => {
        if (code !== 0) console.error(`Worker stopped with exit code ${code}`);
        reject(new Error(`Worker stopped with exit code ${code}`));
      });
    });
  }
}
