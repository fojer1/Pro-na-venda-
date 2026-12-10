import { CountryOption } from '../types/app';

export const COUNTRIES: CountryOption[] = [
  { iso: 'PT', name: 'Portugal', dialCode: '+351', placeholder: '912 345 678' },
  { iso: 'AO', name: 'Angola', dialCode: '+244', placeholder: '923 456 789' },
  { iso: 'MZ', name: 'Moçambique', dialCode: '+258', placeholder: '84 123 4567' },
  { iso: 'BR', name: 'Brasil', dialCode: '+55', placeholder: '11 98765-4321' },
  { iso: 'CV', name: 'Cabo Verde', dialCode: '+238', placeholder: '991 23 45' },
  { iso: 'GW', name: 'Guiné-Bissau', dialCode: '+245', placeholder: '955 123 456' },
  { iso: 'ST', name: 'São Tomé e Príncipe', dialCode: '+239', placeholder: '990 1234' },
  { iso: 'TL', name: 'Timor-Leste', dialCode: '+670', placeholder: '7723 4567' },
  { iso: 'ES', name: 'Espanha', dialCode: '+34', placeholder: '612 34 56 78' },
  { iso: 'FR', name: 'França', dialCode: '+33', placeholder: '6 12 34 56 78' },
  { iso: 'GB', name: 'Reino Unido', dialCode: '+44', placeholder: '7700 900077' },
  { iso: 'CH', name: 'Suíça', dialCode: '+41', placeholder: '79 123 45 67' },
  { iso: 'DE', name: 'Alemanha', dialCode: '+49', placeholder: '1512 3456789' },
  { iso: 'LU', name: 'Luxemburgo', dialCode: '+352', placeholder: '621 123 456' },
  { iso: 'BE', name: 'Bélgica', dialCode: '+32', placeholder: '470 12 34 56' },
  { iso: 'US', name: 'Estados Unidos', dialCode: '+1', placeholder: '202 555 0143' },
  { iso: 'CA', name: 'Canadá', dialCode: '+1', placeholder: '416 555 0199' },
];

export function findCountryByIso(iso: string): CountryOption {
  return COUNTRIES.find((country) => country.iso === iso) ?? COUNTRIES[0];
}
