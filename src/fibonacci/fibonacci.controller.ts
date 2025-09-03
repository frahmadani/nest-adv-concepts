import { Controller, Get, Query } from '@nestjs/common';
import { FibonacciWorkerHost } from './fibonacci.worker-host';

@Controller('fibonacci')
export class FibonacciController {
    constructor(private readonly fibonacciWorkerHost: FibonacciWorkerHost) {}

    @Get()
    fibonacci(@Query('n') n = 10) {
        return this.fibonacciWorkerHost.run(n);
    }
}

// curl:
// curl -X GET -w "\nTime total: %{time_total}s\n" "localhost:3000/fibonacci/?n=41"
