export class Login {
    usernameOrEmail: string;
    password: string;

    constructor() {
        this.usernameOrEmail = '';
        this.password = '';
    }
}

export class Register {
    firstName: string;
    lastName: string;
    userName: string;
    email: string;
    password: string;

    constructor() {
        this.firstName = '';
        this.lastName = '';
        this.userName = '';
        this.email = '';
        this.password = '';
    }
}