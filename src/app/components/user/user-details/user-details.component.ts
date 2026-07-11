import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from 'src/app/models/Iuser';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { UserService } from 'src/app/services/user.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';


@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {

  userdetails!: Iuser;
  userId!: string;
  userArr!: Iuser[];

  constructor(
    private _routes: ActivatedRoute,
    private _userService: UserService,
    private router: Router,
    private _snackbar: SnackbarService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.fetchUserByUserDetails();
  }

  fetchUserByUserDetails(): void {

    this._routes.params.subscribe({
      next: (params) => {

        this.userId = params['userId'];

        this._userService.fetchuserbyId(this.userId).subscribe({
          next: (data) => {
            console.log(data);
            this.userdetails = data;
          },
          error: (err) => {
            console.log(err);
          }
        });

      }
    });

  }


  onEditUser(id: string) {
    this.router.navigate(['/edit', id]);
  }

  onremoveuser(userId: string) {

    let config = new MatDialogConfig();
    config.width = '350px';
    config.disableClose = true;
    config.data = 'are you sure the you';

    let matR = this.dialog.open(GetConfirmComponent, config)
    matR.afterClosed().subscribe(res => {
      if (res) {
        this._userService.removeuser(userId).subscribe({
          next: res => {
            this._snackbar.openSnackBar(res.msg);
          },
          error: err => {
            this._snackbar.openSnackBar(err.msg);

          }
        })

      }
    })





  }
}