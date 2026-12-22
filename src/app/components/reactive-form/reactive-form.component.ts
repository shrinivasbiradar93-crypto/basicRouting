import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { countries } from 'src/app/const/counties';
import { empIDvalidation } from 'src/app/validators/empvalidation';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.scss']
})
export class ReactiveFormComponent implements OnInit {

  constructor() { }
  isPasswordVisible: boolean = false;

  showPasswordToolTip: boolean = false

  signUpForm!: FormGroup;

  countriesArr: string[] = countries

  genderArr: Array<string> = ['Male', 'Female', 'Others']

  ngOnInit(): void {
    this.onLoadControls();
    this.handlecurrentAddress();
    this.handlePermenentAddress();
    this.onSkillAdd()
    this.passwordHandler()
    this.confirmPasswordHandler()
    this.addDependents()
    // this.onsaveVal()
    //  console.log(this.permAddressval);

  }

  get passwordValue() {
    return this.signUpForm.get('password')?.value || '';
  }

  get uppercase(): boolean {
    return /[A-Z]/.test(this.passwordValue);
  }

  get lowerCase(): boolean {
    return /[a-z]/.test(this.passwordValue)
  }

  get number(): boolean {
    return /[0-9]/.test(this.passwordValue)
  }

  get specialCahr(): boolean {
    return /[^A-Za-z0-9]/.test(this.passwordValue);
  }

  get hasLength(): boolean {
    return this.passwordValue.length === 8;
  }

  onLoadControls() {
    this.signUpForm = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(12)]),
      email: new FormControl(null, [Validators.required]),
      empId: new FormControl(null, [Validators.required, empIDvalidation.isEmpValid]),
      gender: new FormControl('Male'),
      address: new FormGroup({
        current: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('India', [Validators.required]),
          pincode: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9]/), Validators.maxLength(6)])
        }),

        permenent: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9]/)])
        })
      }),
      isSameAddress: new FormControl({ value: false, disabled: true }),
      skills: new FormArray([]),
      password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/)]),
      confirmpassword: new FormControl({ value: null, disabled: true }, [Validators.required]),
      dependents: new FormArray([

      ])
    })
  }

  get depGroup() {
    return new FormGroup({
      fullName: new FormControl(null, Validators.required),
      citizenShip: new FormControl("India"),
      relationShip: new FormControl(null, Validators.required),
      isTravlingWithMe: new FormControl(false)
    })
  }

  addDependents() {
    if (this.dependent.valid) {
      const group = this.depGroup
      this.dependent.push(group)

    }

  }

  handlePermenentAddress() {
    const isAddSame = this.signUpForm.get('isSameAddress')
    const currentAddress = this.signUpForm.get('address')?.get('current')
    const permAddress = this.signUpForm.get('address')?.get('permenent')
    isAddSame?.valueChanges
      .subscribe(res => {

        if (res) {
          const currentAddVal = currentAddress?.value
          permAddress?.patchValue(currentAddVal)
          permAddress?.disable()
        } else {
          permAddress?.reset();
          permAddress?.enable()
        }
      })
  }

  handlecurrentAddress() {
    const currentAddress = this.signUpForm.get('address')?.get('current');
    currentAddress?.valueChanges
      .subscribe(res => {
        console.log(currentAddress.valid);

        if (currentAddress.valid) {
          this.signUpForm.get('isSameAddress')?.enable()
        } else {
          this.signUpForm.get('isSameAddress')?.reset()
          this.signUpForm.get('isSameAddress')?.disable()
        }
      })
  }

  get allControls() {
    return this.signUpForm.controls
  }

  get dependent() {
    return this.signUpForm.get('dependents') as FormArray
  }

  get skillsArr() {
    return this.signUpForm.get('skills') as FormArray
  }

  passwordHandler() {
    const password = this.signUpForm.get('password')
    const confirmpassword = this.signUpForm.get('confirmpassword')
    password?.valueChanges
      .subscribe(res => {
        if (password.valid) {
          confirmpassword?.enable()
        } else {
          confirmpassword?.disable();
          confirmpassword?.reset();
        }
      })
  }

  confirmPasswordHandler() {
    const password = this.signUpForm.get('password')?.value
    const confirmpassword = this.signUpForm.get('confirmpassword')

    confirmpassword?.valueChanges
      .subscribe(val => {
        if (val === password) {
          confirmpassword.setErrors(null)
        } else {
          confirmpassword.setErrors({
            passwordMismatch: `Password and Confirm Password must be same.`
          })
        }
      })

  }

  onShowPass() {
    this.isPasswordVisible = !this.isPasswordVisible
  }

  onSkillAdd() {
    if (this.skillsArr.valid && this.skillsArr.length < 5) {
      let inputControl = new FormControl(null, Validators.required)
      this.skillsArr.push(inputControl)
    }
  }

  onRemoveSkill(i: number) {
    console.log(i);
    this.skillsArr.removeAt(i)

  }


  onSignUp() {
    console.log(this.signUpForm);
    console.log(this.signUpForm.value);

  }


}