export interface ServerResponse<T> {
    statusCode: number
    message: string
    data: T
  }
  
  export interface playerAddParams {
    first_name: string
    last_name: string
    casino: string
    location: string
    signUpDate: Date
    depositDate: Date
    depositAmount: number
    providerId: number
    welcomeEmailSlip: Blob
    depositSlip: Blob
    betSlip: Blob
  }

  export type Can = {
    id: number
    text: string
    description?: string
    image_url?: string
    url: string
    rating: number
    type: string
    state: string
    file: File
  }
  
  type File = {
    canId?: number
    encoding?: string
    filename: string
    id?: number
    originalname: string
    path?: string
  }
  
  export type CanStates = {
    id?: number
    name?: string
    label?: string
    slug?: string
    cans?: Can[]
    provider?: Provider
  }
  
  export type Provider = {
    id?: number
    name?: string
    status?: boolean
    slug: string
    hasTypes: boolean
    cans: Can[] | []
    CanStates: CanStates[] | []
    data?: []
  }

  export const States = [
    {
      value: "ONTARIO",
      slug: "on",
    },
    {
      value: "Outside of Ontario",
      slug: "ca",
    },
  ]

  export const Types = [
    {
      slug: "casino",
      label: "CASINO",
    },
    {
      slug: "sports",
      label: "SPORTSBOOK",
    },
  ]
  
