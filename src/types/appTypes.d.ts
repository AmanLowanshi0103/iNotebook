export type Props = {
  showAlert: (message: string, type: "success" | "error" | "info" | "danger") => void;
};

export type User ={
  Name: string
  Email: string
  Password : string
}

export type messageData ={
  message: string
  type: string
}


export interface Notes {
  _id: string
  Title: string
  Description: string
}
