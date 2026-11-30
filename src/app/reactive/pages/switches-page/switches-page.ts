import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'switches-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './switches-page.html',
})
export class SwitchesPageComponent {
  

  private fb = inject(FormBuilder);
 formUtils = FormUtils;


 myForm: FormGroup = this.fb.group({
    gender: ['M', Validators.required],
    wantNotification: [true],
    termAndConditions: [false, Validators.requiredTrue],
  });

  onSubmit(){
    if(this.myForm.invalid) {
     this.myForm.markAllAsTouched()
     return;
    }
}





}
  




