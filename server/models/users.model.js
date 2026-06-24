import crypto from "crypto";
import mongoose from "mongoose";

const passwordHashSchema = new mongoose.Schema(
  {
    salt: {
      type: String,
      required: true,
    },
    hash: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    password: {
      type: passwordHashSchema,
      required: true,
      select: false,
    },
  },
  { timestamps: true }
);

userSchema.methods.setPassword = async function setPassword(plainPassword) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = await new Promise((resolve, reject) => {
    crypto.scrypt(plainPassword, salt, 64, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey.toString("hex"));
    });
  });

  this.password = { salt, hash };
};

userSchema.methods.verifyPassword = async function verifyPassword(plainPassword) {
  const hash = await new Promise((resolve, reject) => {
    crypto.scrypt(plainPassword, this.password.salt, 64, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey.toString("hex"));
    });
  });

  return crypto.timingSafeEqual(
    Buffer.from(hash, "hex"),
    Buffer.from(this.password.hash, "hex")
  );
};

userSchema.methods.toSafeJSON = function toSafeJSON() {
  return {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
  };
};

const User = mongoose.model("User", userSchema);

export default User;
