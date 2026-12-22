import { AbstractControl, ValidationErrors } from "@angular/forms";



export class empIDvalidation {
    static isEmpValid(control: AbstractControl) : ValidationErrors | null{
        let val: string = control.value as string

        if (!val) {
            return null
        }

        let regExp = /^[A-Z]\d{3}$/

        const isValid = regExp.test(val)

        if (isValid) {
          return null
        } else {
            return {
                invalidEmpId: `Invalid Emp ID (E123)`
            }
        }

    }
}