import { Controller, Get, Query } from '@nestjs/common';

@Controller('fibonacci')
export class FibonacciController {

  @Get()
  fibonacci(@Query('n') n = 10) {
    if (n < 2) {
      return n;
    }
    return this.fibonacci(n - 1) + this.fibonacci(n - 2);
  }
}

// curl:
// curl -X GET -w "\nTime total: %{time_total}s\n" "localhost:3000/fibonacci/?n=41"
