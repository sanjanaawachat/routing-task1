export interface Iuser {
  userName: string;
  userId: string;
  userRole: string;
  profileDescription: string;
  profileImage: string;
  skills: string[];
  experienceYears: string;
  isActive: boolean;
  address: IAddress;
}

export interface IAddress {
  current: ILocation;
  permanent: ILocation;
}

export interface ILocation {
  city: string;
  state: string;
  country: string;
  zipcode: string;
}

export interface Ires<T> {
  msg: string;
  data: T;
}