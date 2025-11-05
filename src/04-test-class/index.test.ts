// Uncomment the code below and write your tests
// import { getBankAccount } from '.';
import * as lodash from 'lodash';
import {
  getBankAccount,
  InsufficientFundsError,
  TransferFailedError,
  SynchronizationFailedError,
} from './index';

jest.mock('lodash', () => ({
  random: jest.fn(),
}));

describe('BankAccount', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  test('should create account with initial balance', () => {
    const account = getBankAccount(100);

    expect(account.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(50);

    expect(() => account.withdraw(100)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const fromAccount = getBankAccount(50);
    const toAccount = getBankAccount(0);

    expect(() => fromAccount.transfer(100, toAccount)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(100);

    expect(() => account.transfer(50, account)).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    const account = getBankAccount(50);

    account.deposit(25);

    expect(account.getBalance()).toBe(75);
  });

  test('should withdraw money', () => {
    const account = getBankAccount(80);

    account.withdraw(30);

    expect(account.getBalance()).toBe(50);
  });

  test('should transfer money', () => {
    const fromAccount = getBankAccount(100);
    const toAccount = getBankAccount(20);

    fromAccount.transfer(40, toAccount);

    expect(fromAccount.getBalance()).toBe(60);
    expect(toAccount.getBalance()).toBe(60);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    (lodash.random as jest.Mock)
      .mockImplementationOnce(() => 42)
      .mockImplementationOnce(() => 1);

    const account = getBankAccount(0);

    const result = await account.fetchBalance();

    expect(result).toBe(42);
    expect(lodash.random).toHaveBeenCalledTimes(2);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const account = getBankAccount(0);
    const fetchBalanceSpy = jest
      .spyOn(account, 'fetchBalance')
      .mockResolvedValue(75);

    await account.synchronizeBalance();

    expect(fetchBalanceSpy).toHaveBeenCalledTimes(1);
    expect(account.getBalance()).toBe(75);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const account = getBankAccount(100);

    jest.spyOn(account, 'fetchBalance').mockResolvedValue(null);

    await expect(account.synchronizeBalance()).rejects.toBeInstanceOf(
      SynchronizationFailedError,
    );
  });
});
