import { Injectable } from '@angular/core';
import { Ires, Iuser } from '../models/Iuser';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  usersArr: Iuser[] = [
    {
      userName: 'May',
      userId: '125',
      userRole: 'Admin',
      profileDescription: 'Frontend developer with Angular experience.',
      profileImage: './assets/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-26093.avif',
      skills: ['Angular', 'TypeScript', 'HTML', 'CSS'],
      experienceYears: '1 to 3 years',
      isActive: true,
      address: {
        current: {
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '411001'
        },
        permanent: {
          city: 'Nagpur',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '440001'
        }
      }
    },
    {
      userName: 'Rahul',
      userId: '126',
      userRole: 'Developer',
      profileDescription: 'Angular Full Stack Developer.',
      profileImage: '/assets/vecteezy_user-icon-on-transparent-background_19879186.png',
      skills: ['Angular', 'Node.js', 'MongoDB'],
      experienceYears: '3 to 5 years',
      isActive: true,
      address: {
        current: {
          city: 'Mumbai',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '400001'
        },
        permanent: {
          city: 'Nashik',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '422001'
        }
      }
    },
    {
      userName: 'Priya',
      userId: '127',
      userRole: 'Candidate',
      profileDescription: 'UI/UX and Angular Developer.',
      profileImage: '/assets/woman-avatar-profile-icon-vector-illustration_874723-207 (1).avif',
      skills: ['HTML', 'CSS', 'Bootstrap', 'Angular'],
      experienceYears: '2 years',
      isActive: false,
      address: {
        current: {
          city: 'Nagpur',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '440001'
        },
        permanent: {
          city: 'Amravati',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '444601'
        }
      }
    }
  ];

  fetchallusers(): Observable<Iuser[]> {
    return of(this.usersArr)
  }

  fetchuserbyId(id: string): Observable<Iuser> {
    let userOBJ = this.usersArr.find(t => t.userId === id)!
    return of(userOBJ);
  }


  adduser(user: Iuser): Observable<Ires<Iuser>> {
    this.usersArr.unshift(user);
    return of({
      msg: 'this user is added successfully!!!!!!!!!!!!!!!!',
      data: user
    })
  }

  removeuser(id: string){
    let getIndex = this.usersArr.findIndex(t => t.userId === id);
   let arr =  this.usersArr.splice(getIndex, 1);
    return of({
      msg : `The user with id ${id} is removed successfully !!! `,
      data : arr[0].userId
    })
  }


  updateUser(user: Iuser): Observable<Ires<Iuser>> {

    const index = this.usersArr.findIndex(
      u => u.userId === user.userId
    );


    this.usersArr[index] = user;



    return of({
      msg: 'User updated successfully!',
      data: user
    });

  }

}


