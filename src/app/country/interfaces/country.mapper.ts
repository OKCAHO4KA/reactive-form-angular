import { Country } from "../interfaces/country.interface";
import { CountryResponse } from "./countryResponse.interface";

export class CountryMapper {



  // 1. Принимает ОДИН сырой объект страны (элемент из data.objects)
  static mapRawItemToCountry(item: any): Country {
    return {
      name: item.names?.['official'] ?? 'No name',
      region: item.region ?? 'No exists',
      alpha3: item.codes?.alpha_3 ?? 'No exists',
      borders: Array.isArray(item.borders) ? item.borders.map(String) : []
    };
  }

  // 2. Для getCountryByAlphaCode (достает первую страну из ответа)
  static mapResponseToSingleCountry(response: CountryResponse): Country {
    const firstItem = response.data.objects[0];
    return CountryMapper.mapRawItemToCountry(firstItem);
  }

  // 3. Для getCountriesByRegion (преобразует весь массив стран из ответа)
  static mapResponseToCountriesArray(response: CountryResponse): Country[] {
    return response.data?.objects?.map(item => CountryMapper.mapRawItemToCountry(item)) ?? [];
  }
}
