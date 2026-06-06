import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { authRepository } from "./auth.repository.js";

export const authService = {
  async register(data) {
    const existingUser = await authRepository.findByEmail(data.email);

    if (existingUser) {
      throw new Error("Email already exists");
    }

    if (data.nationalId) {
      const existingNationalId = await authRepository.findByNationalId(
        data.nationalId
      );

      if (existingNationalId) {
        throw new Error("National ID already exists");
      }
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await authRepository.create({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: hashedPassword,
      phone: data.phone,
      nationalId: data.nationalId,
      role: data.role,
    });

    return user;
  },

  async login(data) {
    const user = await authRepository.findByEmail(data.email);

    if (!user) {
      throw new Error("Invalid credentials user not found");
    }

    if (!user.isActive) {
      throw new Error("Account is disabled");
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new Error("Invalid credentials password or email does not match");
    }

    const token = jwt.sign(
      {
        userId: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return {
      token,

      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
    };
  },
  async logout(userId) {
    return await authRepository.updateById(userId, {
      refreshToken: null,
    });
  },
  async updateUser(userId, data) {
    const user = await authRepository.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    const updatedUser = await authRepository.updateById(userId, {
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
    });

    return updatedUser;
  },
  async getProfile(userId) {
    const user = await authRepository.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      createdAt: user.createdAt,
    };
  },
};




