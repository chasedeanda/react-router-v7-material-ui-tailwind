import { useQuery } from '@tanstack/react-query';

export const login = useQuery({ queryKey: ['login'], queryFn: () => {} });
