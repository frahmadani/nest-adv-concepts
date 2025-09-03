import { Injectable } from '@nestjs/common';

@Injectable()
export class RewardsService {
    sendReward() {
        console.log('This is RewardService, lazy loaded...')
    }
}
