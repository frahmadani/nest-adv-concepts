import {
  Injectable,
  OnApplicationBootstrap,
  OnApplicationShutdown,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { join } from 'path';
import { filter, firstValueFrom, fromEvent, map, Observable } from 'rxjs';
import { Worker } from 'worker_threads';

@Injectable()
export class FibonacciWorkerHost
  implements OnApplicationBootstrap, OnApplicationShutdown
{
    // Represent the underlying worker instance
    private worker: Worker;
    // To store our message in an RxJS observable stream
    private message$: Observable<{ id: string; result: number }>;

  onApplicationBootstrap() {
    // Initialize the worker instance
    this.worker = new Worker(join(__dirname, 'fibonacci.worker.js'));
    // Create event stream from this.worker on 'message'
    this.message$ = fromEvent(this.worker, 'message') as Observable<{
      id: string;
      result: number;
    }>;
  }

  async onApplicationShutdown() {
    // clean up worker
    this.worker.terminate();
  }

  run(n: number) {
    // Unique id to differentiate between requests
    const uniqueId = randomUUID();
    // Send message to the worker
    this.worker.postMessage({ n, id: uniqueId });
    return firstValueFrom(
      // convert our Observable to a Promise
      this.message$.pipe(
        filter(({ id }) => id === uniqueId), // filter out messages by IDs
        map(({ result }) => result), // pluck result value
      ),
    );
  }
}
