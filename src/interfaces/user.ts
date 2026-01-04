

/**
 * 🔹 User interface
 */
export interface IUser {
  name: string;
  email: string;
  password: string;
  role?: string;
}


/**
 * 🔹 Instance methods
 */
export interface IUserMethods {
  comparePassword(candidatePassword: string): Promise<boolean>;
}


