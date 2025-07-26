import { RolesEnum } from "../enums/roles-enum";

export interface UserResponseModel {
    id: number;
    firstName?: string;
    lastName?: string;
    userName?: string;
    email?: string;
    profileImage?: string;
    profileColor?: string;
    bio?: string;
    roleId: RolesEnum;
}