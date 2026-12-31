

export interface ContactUsType  {
  id?:string
  name: string
  email: string
  phone: string
  organisation: string
  preferredContact: 'Email' | 'Phone' | 'WhatsApp'
  service: string
  timeline:
    | 'Immediately'
    | 'Within one month'
    | 'Within three months'
    | 'Within six months'
    | 'More than six months'
    | 'Flexible'
  message: string
  status?: string
  createdAt?: string
  updatedAt?: string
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

export interface SpeakerProfileRecord {
  id?: string
  SpeakerName: string
  SpeakerImageURL?: string
  Qualification?: string
  Biography?: string
  Edition?: string
  EventId?: string
  Event?: {
    id?: string
    EventTitle?: string
    description?: string
    date?: string
  } | null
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
  id?: string;
  name: string;
  email: string;
  // emailVerified: boolean;
  image?: string | null;
  createdAt?: string;
  updatedAt?: string;
  role: string;
}



export interface DocumentType {
  id: string;
  name: string;
  originalName: string;
  filename: string;
  path: string;
  mimetype: string;
  size: number;
  createdAt: string;
  updatedAt: string;
};


// export type DashboardResponse = {
//   success: boolean;
//   message: string;
//   data: DashboardData;
// };
