import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../Service/employee.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css',
  providers : [EmployeeService,RouterModule]
})

export class SignUpComponent 
{
  grp : FormGroup;
  constructor(private myRouter : Router, private bld : FormBuilder, private ObjEmpSer : EmployeeService)
  {
    this.grp = this.bld.group({
      Email : ['',Validators.required],
      Password:['',Validators.required],
      Age:['',Validators.required],
      Name:['',Validators.required]
    })
  }
  onSubmit() : void
  {
    // Proceed if valid
    console.log('Form submitted:', this.grp.value);

    //Call the service to save the record in backend.
    let data = this.grp.value;
    this.ObjEmpSer.CreateAccount(data).subscribe(
      next=>{
          console.log(next)
        },
      error=>{
        console.log(error)
      }
    )
    //Redirect to sign-in(Login).
    this.myRouter.navigate(['/Login']);
  }
}
