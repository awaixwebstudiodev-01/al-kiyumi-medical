import { createContext } from 'react';

export const UserContext = createContext('John Doe');
export const EmailContext = createContext('john.doe@example.com');
export const PhoneContext = createContext('+968 0000 0000');

export const UpdateNameContext = createContext<(name: string) => void>(() => {});
export const UpdateEmailContext = createContext<(email: string) => void>(() => {});
export const UpdatePhoneContext = createContext<(phone: string) => void>(() => {});