export interface IGrpcService {
  serviceName: string;
  package: string;
  protoPath: string;
}

export interface GrpcResponse<T = any> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
  error?: string;
}