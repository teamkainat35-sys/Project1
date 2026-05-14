import mongoose, { Schema, Document, models } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  image?: string;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  name:      { type: String, required: true },
  email:     { type: String, required: true, unique: true },
  password:  { type: String },
  image:     { type: String },
  createdAt: { type: Date, default: Date.now },
});

const User = models.User || mongoose.model<IUser>("User", UserSchema);
export default User;

