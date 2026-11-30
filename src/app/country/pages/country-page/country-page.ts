import { JsonPipe } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';
import { count, filter, switchMap, tap } from 'rxjs';
import { CountryMapper } from '../../interfaces/country.mapper';

@Component({
  selector: 'country-page',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './country-page.html',
})
export class CountryPageComponent {

fb = inject(FormBuilder);
countryService = inject(CountryService);
regions = signal(this.countryService.regions);
countriesByRegion = signal<Country[]>([]);
borders = signal<Country[]>([]);

myForm = this.fb.group({
region: ['', Validators.required],
country: ['', Validators.required],
borders: ['', Validators.required]
});

onFormChanged = effect((onCleaner)=>{

    const regionSubscription = this.onRegionChanged();
    const countrySubscription = this.onCountryChanged();
    
    onCleaner(()=>{
      regionSubscription.unsubscribe();
      countrySubscription.unsubscribe();
    });

  // const formRegionChanged = this.myForm.get('region')?.valueChanges.subscribe(
  //   value => {
  //     console.log({value});//la suscripcion no se limpia
    
  //   onCleaner(()=>{
  //     formRegionChanged?.unsubscribe()
  //   })
  //   })  
})

onRegionChanged() {
return this.myForm.get('region')!.valueChanges
// .subscribe( (region) => {
//   this.countryService.getCountriesByRegion(region!)
//   .subscribe(countries => console.log(countries));
// })
.pipe( tap (()=> this.myForm.get('country')!.setValue('')),
tap (()=> this.myForm.get('borders')!.setValue('')),
tap(()=> {
  this.borders.set([]);
  this.countriesByRegion.set([]);
}),
switchMap( (region) => this.countryService.getCountriesByRegion(region ?? ''))
).subscribe((countries)=>  this.countriesByRegion.set(countries));


// .pipe( tap ((region)=> console.log({region}))).subscribe((region) =>{}
}

onCountryChanged() {
  return this.myForm.get('country')!.valueChanges
  .pipe(
    tap( () => this.myForm.get('borders')!.setValue('')),
    filter(value => value!.length > 0),
    switchMap( ( code ) => 
      this.countryService.getCountryByAlphaCode(code ?? '')
    ),
    switchMap( country => {
      
      return this.countryService.getCountryNamesByCodes(country.borders)})

     
  )
  .subscribe((borders)=>
  {
this.borders.set(borders);
  })
}

}
