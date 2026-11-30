import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'register-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './register-page.html',
})
export class RegisterPageComponent {

formUtils = FormUtils;
private fb = inject(FormBuilder)



myRegForm = this.fb.group({
name: ['', Validators.required, Validators.pattern(this.formUtils.namePattern)],
email: ['', [Validators.required, Validators.pattern(this.formUtils.emailPattern)], this.formUtils.checkingServerResponse],
username: ['',[Validators.required, Validators.minLength(3), Validators.pattern(this.formUtils.notOnlySpacesPattern), this.formUtils.notStrider]],
password1: ['',[Validators.required, Validators.minLength(6)]],
password2: ['',Validators.required]},
{
  validators: [ this.formUtils.isFieldOneEqualFieldTwo('password1', 'password2')]
});



  onSubmit() {
    if(this.myRegForm.invalid) {
     this.myRegForm.markAllAsTouched()
     return;
    }
}

}
