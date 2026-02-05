import * as crypto from 'crypto';
import { workerData, parentPort } from 'worker_threads';

interface ICreateWorkerPayload {
  data: string;
  salt: string;
}

function cryptoHashGenerator(hashpayload: ICreateWorkerPayload): string {
  return crypto
    .pbkdf2Sync(hashpayload.data, hashpayload.salt, 100000, 64, 'sha512')
    .toString('hex');
}

const { data, salt } = workerData;
const hash = cryptoHashGenerator({ data, salt });
parentPort?.postMessage(hash);
