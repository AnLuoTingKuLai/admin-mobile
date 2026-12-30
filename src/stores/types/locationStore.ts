export interface LocationInfo {
  latitude?:string;
  longitude?:string;
}

export interface LocationState {
    curCity: any;
    city?:string;
    chooseCityList: any;
    locationInfo: LocationInfo;
    locationInfoLast?:LocationInfo;
    locationTime: any;
}
export interface LocationResult {
    city: string;
    lng?: string;
    lat?: string;
}
export interface CityInfo {
    default?: any;
    id?: number;
    n?: string;
    s?: string;
    b?: boolean;
}
