import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { Iuser } from 'src/app/models/Iuser';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { UserService } from 'src/app/services/user.service';


@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  userArr!: Iuser;
  editUserId!: string;
  isInEditmode = false;

  loginForm!: FormGroup;
  userForm!: FormGroup;
  imagePreview: string | ArrayBuffer | null = null;
  selectedFile!: File;

  constructor(private _userService: UserService,private _snackbarService:SnackbarService,
    private _router: Router, private _route: ActivatedRoute, private fb: FormBuilder,private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.CreateUserForm();
    this.patchdata();
    this.isAddSameHandler();
  }

CreateUserForm(): void {

  this.userForm = this.fb.group({

    userName: ['', Validators.required],

    userRole: ['Candidate', Validators.required],

    profileDescription: ['', Validators.required],

    profileImage: ['', Validators.required],

    experienceYears: ['', Validators.required],

    isActive: [true],

    isAddSame: [false],

    address: this.fb.group({

      current: this.fb.group({

        city: ['', Validators.required],
        state: ['', Validators.required],
        country: ['India', Validators.required],
        zipcode: ['', Validators.required]

      }),

      permanent: this.fb.group({

        city: ['', Validators.required],
        state: ['', Validators.required],
        country: ['India', Validators.required],
        zipcode: ['', Validators.required]

      })

    }),

    skills: this.fb.array([
      this.fb.control('', Validators.required)
    ])

  });

}

isAddSameHandler() {

  this.userForm.get('isAddSame')?.valueChanges.subscribe((checked: boolean) => {

    const currentAddress = this.userForm.get('address.current');
    const permanentAddress = this.userForm.get('address.permanent');

    if (checked) {

      // Copy Current Address
      permanentAddress?.patchValue(currentAddress?.value);

      // Disable Permanent Address
      permanentAddress?.disable();

    } else {

      // Enable Permanent Address
      permanentAddress?.enable();

      // Clear Permanent Address
      permanentAddress?.reset({
        city: '',
        state: '',
        country: 'India',
        zipcode: ''
      });

    }

  });

}


  patchdata() {
    this._route.params.subscribe(params => {

      if (params['userId']) {

        this.isInEditmode = true;

        this.editUserId = params['userId'];

        this._userService.fetchuserbyId(this.editUserId).subscribe({
          next: (user: Iuser) => {

            this.patchForm(user);

          },
          error: (err) => {
            console.log(err);
          }
        });

      }

    });

  }
  patchForm(user: Iuser) {

    this.userForm.patchValue({

      userName: user.userName,
      userRole: user.userRole,
      profileDescription: user.profileDescription,
      experienceYears: user.experienceYears,
      isActive: user.isActive,
      profileImage: user.profileImage,
      address: user.address

    });

    this.skillarr.clear();

    user.skills.forEach(skill => {
      this.skillarr.push(this.fb.control(skill));
    });

    this.imagePreview = user.profileImage;

  }

  onFileSelected(event: any): void {

    const file = event.target.files[0];

    if (file) {

      this.selectedFile = file;

      // Set file in form control
      this.userForm.patchValue({
        profileImage: file
      });

      this.userForm.get('profileImage')?.updateValueAndValidity();

      // Preview image
      const reader = new FileReader();

      reader.onload = () => {
        this.imagePreview = reader.result;
      };

      reader.readAsDataURL(file);
    }
  }
  get formcontrols() {
    return this.userForm.controls;
  }

  get skillarr() {
    return this.formcontrols['skills'] as FormArray;
  }


  addSkillControl(): void {
      if (this.skillarr.length < 4) {
       this.skillarr.push(new FormControl('', Validators.required));
  } else {
    alert('You can add a maximum of 4 skills.');
  }
 
  }

  removeSkill(index: number): void {
    this.skillarr.removeAt(index);
  }

  adduser() {
    if (this.userForm.invalid) {
      console.log(this.userForm.value);
      return;
    }

    const newUser: Iuser = {
      ...this.userForm.value,
      userId: new Date().getTime().toString(),
      profileImage: this.imagePreview
    };

    console.log(newUser);

    this._userService.adduser(newUser).subscribe({
      next: (res) => {
        console.log(res.data);
        this._router.navigate(['/user']);
        this._snackbarService.openSnackBar('user added succesflly!!!!!!!');

      }
    })
  }

  onUpdateUser() {
    console.log('Update clicked');

    console.log(this.userForm.valid);
    console.log(this.editUserId);
    console.log(this.userForm.value);

    if (this.userForm.valid) {

      const updatedUser: Iuser = {
        ...this.userForm.value,
        userId: this.editUserId,
        profileImage: this.imagePreview
      };

      this._userService.updateUser(updatedUser).subscribe({
        next: (res) => {
          console.log(res);

          this.userForm.reset();
          this.isInEditmode = false;
          this.imagePreview = '';
          this._router.navigate(['/user']);
        this._snackbarService.openSnackBar('user updated succesfujlly!!!!!!!');
        }
      });

    }

  }

  
}
