import { AbstractControl, FormArray, FormGroup, ValidationErrors } from "@angular/forms";
import { ValidationError } from "@angular/forms/signals";




 async function sleep() {
return new Promise( resolve => {
  setTimeout(()=>{
    resolve(true)}, 2500);
  })
}

export class FormUtils {


  static namePattern = '([a-zA-Z]+) ([a-zA-Z]+)';
  static emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  static notOnlySpacesPattern = '^[a-zA-Z0-9]+$';


    static   isValidField(form:FormGroup, fieldName: string): boolean|null { 

    return !!form.controls[fieldName].errors && form.controls[fieldName].touched;

  }

static getTextError (errors: ValidationErrors) {
      for(const key of Object.keys(errors)){
      switch (key) {
        case 'required' :
          return 'Este campo es requerido'

        case 'minlength':
          return `Minimo de ${errors['minlength'].requiredLength } caracteres`

       case 'min': 
          return `Valor mínimo de ${errors['min'].min}`

       case 'email': 
          return `Ingresa un correo electrónico correcto`
       case 'userTaken': 
          return `El usuario ya existe`

       case 'emailTaken': 
          return `El correo está registrado ya`

       case 'passwordNotEqual': 
          return `Las contraseñas no coinciden`

       case 'pattern': 
         if(errors['pattern'].requiredPattern === this.emailPattern) {
           return `El correo electrónico no es correcto`
           }
          return 'Revisa datos introducidos'
        
        default: 
        return 'Error, revisa los datos introducidos'
        }
      }
      return  null;
}

   static getFieldError (form:FormGroup, fieldName:string): string |null {
    if(!form.controls[fieldName]) return null;
    const errors = form.controls[fieldName].errors ?? {};
    return  this.getTextError(errors);
   }

   static isValidFieldInArray(formArray: FormArray, index: number): boolean | null {
    return (formArray.controls[index].errors && formArray.controls[index].touched);
  }

  static getFieldErrorInArray(formArray: FormArray, index: number): string|null{
    if(formArray.controls.length===0) return null;
       const errors = formArray.controls[index].errors ?? {};
    return this.getTextError(errors);
}

static isFieldOneEqualFieldTwo(field1: string, field2: string) {
  return (formGroup: AbstractControl) => {
    const field1Value = formGroup.get(field1)?.value;
    const field2Value = formGroup.get(field2)?.value;
    return field1Value === field2Value
    ? null
    : { passwordNotEqual: true }
  }}


static async checkingServerResponse(control: AbstractControl) : Promise <ValidationErrors| null> {

  await sleep();
  const formValue = control.value;
  if( formValue === 'hola@mundo.com') {
    return {
      emailTaken: true
    }
  }
  return null;
}

static notStrider(control: AbstractControl) : ValidationErrors| null {

  const formValue = control.value;
  if( formValue === 'strider') {
    return {
      userTaken: true
    }
  }
  return null;
}


}
