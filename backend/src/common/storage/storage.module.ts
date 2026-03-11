import { Global, Module } from '@nestjs/common';
import { InMemoryStorageService } from './in-memory-storage.service';

@Global()
@Module({
  providers: [InMemoryStorageService],
  exports: [InMemoryStorageService],
})
export class StorageModule {}
