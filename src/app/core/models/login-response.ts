import { user } from "./user-model";
export interface LoginResponse {
  success: boolean;
  message: string;
  timestamp: string;
  data: user &{
    token :string
  }
}