

export interface ContactUsType {

id?: String
FullName:string
BusinessEmail:string,
Organisation:string,
Area_of_interest:string,
HelpNotes:string

}

interface SessionItem {
ProgrameName: string
Edition: string
PoweredBy: string
Date: string
}



export interface SessionType {
    id?:string
title: string
description: string   
YoutubeLink: string
details: SessionItem[]
}

export interface EventType {
id?: String
imageURL: string
date: string
EventTitle:string
description: string
Links: EventLinks[]
}

export interface EventLinks {
LinkUrls: string[]
}

export interface DailyQuotes {
    image:string
}


export interface SpeakerProfiles {
    id?:string
speakerImageURL:string
speakerName: string
qualification: string
Biography:string
}




export type DashboardEvent = {
  id: string;
  EventTitle: string;
  date: string;
  createdAt: string;
};

export type DashboardData = {
  totalUsers: number;
  totalEvents: number;
  totalSpeakers: number;
  totalSessions: number;
  newUsersThisMonth: number;
  recentEvents: DashboardEvent[];
};

export interface UserType {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  createdAt?: string;
  updatedAt?: string;
  role: string;
}

// export type DashboardResponse = {
//   success: boolean;
//   message: string;
//   data: DashboardData;
// };
