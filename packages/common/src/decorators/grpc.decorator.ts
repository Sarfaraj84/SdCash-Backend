import { SetMetadata } from '@nestjs/common';

export const GRPC_SERVICE = 'GRPC_SERVICE';
export const GrpcService = (service: string) => SetMetadata(GRPC_SERVICE, service);
