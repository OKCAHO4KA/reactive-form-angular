import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Country } from '../interfaces/country.interface';
import { forkJoin, map, Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CountryResponse } from '../interfaces/countryResponse.interface';
import { CountryMapper } from '../interfaces/country.mapper';

@Injectable({providedIn: 'root'})
export class CountryService {

    private baseUrl= 'https://api.restcountries.com/countries/v5';
    http = inject(HttpClient);

//  'https://api.restcountries.com/countries/v5/codes.alpha_3/CAN',

private _region = [ 'Americas', 'Africa', 'Asia', 'Europe', 'Oceania' ];

 
get regions(): string[] {
    return [...this._region];
}

getCountriesByRegion( region: string ): Observable<Country[]> {
    const myHeaders = new HttpHeaders({'Authorization': `Bearer ${environment.apiKey}`});
    if( !region)  return of();

    const url = `${this.baseUrl}/region/${region}`;
   const  getRegions = this.http.get<CountryResponse>(url,{headers: myHeaders});
    return getRegions.pipe(
        map(response => CountryMapper.mapResponseToCountriesArray(response))
    );

 }

getCountryByAlphaCode( alphaCode: string): Observable<Country> {
      const myHeaders = new HttpHeaders({'Authorization': `Bearer ${environment.apiKey}`});
    const url = `${ this.baseUrl }/codes.alpha_3/${alphaCode}`;
    console.log(url);
    return this.http.get<CountryResponse>(url, {    headers: myHeaders , })
    .pipe(map (response => CountryMapper.mapResponseToSingleCountry(response)));
}
// https://api.restcountries.com/countries/v5/codes.alpha_3/CAN
getCountryNamesByCodes( borders: string[]): Observable<Country[]> {
    if(!borders || borders.length === 0)return of ([]);
const countryRequests: Observable<Country>[] = [];
borders.forEach( (code) => {
    const request = this.getCountryByAlphaCode(code);
    countryRequests.push(request);
});

    return forkJoin( countryRequests );
}

}