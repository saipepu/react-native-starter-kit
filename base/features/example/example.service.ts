import { getRequest } from '@/base/api/NetworkManager'
import { ExampleResponse } from './example.models'

export interface IExampleService {
  getData(): Promise<ExampleResponse>
}

class ExampleService implements IExampleService {
  async getData(): Promise<ExampleResponse> {
    return getRequest<ExampleResponse>('/example')
  }
}

export const exampleService = new ExampleService()
