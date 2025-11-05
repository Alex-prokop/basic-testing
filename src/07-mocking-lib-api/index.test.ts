// Uncomment the code below and write your tests
import axios, { type AxiosInstance } from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: (fn: unknown) => fn,
}));

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('throttledGetDataFromApi', () => {
  let axiosGetMock: jest.Mock;

  beforeEach(() => {
    axiosGetMock = jest.fn().mockResolvedValue({ data: 'default' });

    mockedAxios.create.mockReturnValue({
      get: axiosGetMock,
    } as unknown as AxiosInstance);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('/posts');

    expect(mockedAxios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const relativePath = '/todos/1';

    await throttledGetDataFromApi(relativePath);

    expect(axiosGetMock).toHaveBeenCalledWith(relativePath);
  });

  test('should return response data', async () => {
    const expectedData = { id: 1, title: 'test post' };

    axiosGetMock.mockResolvedValueOnce({ data: expectedData });

    const result = await throttledGetDataFromApi('/posts/1');

    expect(result).toBe(expectedData);
  });
});
