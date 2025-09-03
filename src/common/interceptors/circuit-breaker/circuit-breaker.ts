import { CallHandler } from '@nestjs/common';
import { tap, throwError } from 'rxjs';

const SUCCESS_THRESHOLD = 3; // the number of successful operations above which we close the circuit
const FAILURE_THRESHOLD = 3; // the number of failures above which we open the circuit
const OPEN_TO_HALF_OPEN_WAIT_TIME = 60000; // 1 minute in milliseconds

enum CircuitBreakerState {
  Closed,
  Open,
  HalfOpen, // transitioning from Open to Closed
}

export class CircuitBreaker {
  private state = CircuitBreakerState.Closed;
  private failureCount = 0;
  private successCount = 0;
  private lastError: Error; // stores the last thrown Error
  private nextAttempt: number; // when is CB should transition from Open to Half Open

    exec(next: CallHandler) {
        if (this.state === CircuitBreakerState.Open) {
            // If it is still not time to make a retry attempt, just rethrow last error
            if (this.nextAttempt > Date.now()) {
                return throwError(() => this.lastError);
            }
            this.state = CircuitBreakerState.HalfOpen;
        }
        return next.handle().pipe(
            tap({
                next: () => this.handleSuccess(),
                error: (err) => this.handleError(err),
            }),
        );
    }

    private handleSuccess() {
        this.failureCount = 0;
        if (this.state === CircuitBreakerState.HalfOpen) {
            // only keep track of successCount when circuit is half open
            this.successCount++;
            
            if (this.successCount >= SUCCESS_THRESHOLD) {
                this.successCount = 0;
                this.state = CircuitBreakerState.Closed;
            }
        }
    }

    private handleError(err: Error) {
        this.failureCount++;
        if (
            this.failureCount >= FAILURE_THRESHOLD ||
            this.state === CircuitBreakerState.HalfOpen
        ) {
            this.state = CircuitBreakerState.Open;
            this.lastError = err;
            this.nextAttempt = Date.now() + OPEN_TO_HALF_OPEN_WAIT_TIME;
        }
    }
}