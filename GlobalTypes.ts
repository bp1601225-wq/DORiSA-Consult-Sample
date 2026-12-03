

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
title: string
description: string   
YoutubeLink: string
details: SessionItem[]
}

export interface EventType {
id?: String
imageURL: string
date: string
description: string
Linkks: EventLinks[]
}

export interface EventLinks {
LinkUrls: string[]
}




