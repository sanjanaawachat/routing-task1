import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Iuser } from 'src/app/models/Iuser';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { UserService } from 'src/app/services/user.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {
  usersArr: Iuser[] = [];
  userForm!: FormGroup;
  constructor(private _userservice: UserService, private _router: Router, private _snackbar:SnackbarService, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.getalluser();
  }
  imagePreview: string | ArrayBuffer | null = null;

  onFileSelected(event: any): void {
    const file = event.target.files[0];

    if (file) {
      this.userForm.patchValue({
        profileImage: file
      });

      this.userForm.get('profileImage')?.updateValueAndValidity();

      const reader = new FileReader();

      reader.onload = () => {
        this.imagePreview = reader.result;
      };

      reader.readAsDataURL(file);
    }
  }
  getalluser() {
    this._userservice.fetchallusers().subscribe({
      next: data => {
        console.log(data);
        this.usersArr = data
        this._router.navigate(['user', this.usersArr[0].userId]);
        this._snackbar.openSnackBar('TEMPLATING ALL DONE!!!!!!!!!!!!!');
      },
      error: err => {
        console.log(err);
  this._snackbar.openSnackBar('SOMETHING WENT WRONG!!!!!!!!!!!!!');
      }
    })
  }
}
