import { Controller, Get, Query } from '@nestjs/common';
import { FibonacciWorkerHost } from './fibonacci.worker-host';
import Piscina from 'piscina';
import { resolve } from 'path';

@Controller('fibonacci')
export class FibonacciController {
    fibonacciWorker = new Piscina({
        filename: resolve(__dirname, 'fibonacci.worker.js')
    })

    @Get()
    fibonacci(@Query('n') n = 10) {
        return this.fibonacciWorker.run(n);
    }
}

// curl:
// curl -X GET -w "\nTime total: %{time_total}s\n" "localhost:3000/fibonacci/?n=41"
