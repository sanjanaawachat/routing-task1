export interface Iloginuser{
    email:string,
    password:string
}

export interface Iregisterlogin{
 email:string,
 password:string,
 userRole:'admin' | 'buyer' | 'SuperAdmin';
}

