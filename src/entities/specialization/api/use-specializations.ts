import { useQuery } from '@tanstack/react-query';
import { getSpecializations } from './get-specializations';


export const useSpecializations = () => {
  return useQuery({
    queryKey: ['specializations', 'all'],
    queryFn: ({signal}) => getSpecializations(signal),
  });
};
