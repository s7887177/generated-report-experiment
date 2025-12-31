export interface Profile {
  id: string;
  'basic-info': {
    name: string;
    gender: string;
  };
  birthinfo: {
    date: string | Date;
    time: string | number;
    location: {
      country: string;
      state: string;
      city: string;
    };
    timezone: string;
  };
}

export interface CalculateRequest {
  birthDateTimeUtc: string;
  name: string;
  gender: string;
  timezoneOffset: number;
  locationName: string;
  language: string;
}

export interface CompositeRequest {
  person1BirthDateTimeUtc: string;
  person2BirthDateTimeUtc: string;
  person1Name: string;
  person1Gender: string;
  person1TimezoneOffset: number;
  person1LocationName: string;
  person2Name: string;
  person2Gender: string;
  person2TimezoneOffset: number;
  person2LocationName: string;
  language: string;
}
