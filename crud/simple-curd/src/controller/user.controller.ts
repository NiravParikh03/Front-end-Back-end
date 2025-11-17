import { Request, Response } from "express";
import User, { IUser } from "../models/user.model";

// CREATE
export const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email, age } = req.body;
        const newUser: IUser = new User({ name, email, age });
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(400).json({ message: "Error creating user", error });
    }
};

// READ (Get all)
export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error });
    }
};

// READ (Get single)
export const getUserById = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Error fetching user", error });
    }
};

// UPDATE
export const updateUser = async (req: Request, res: Response) => {
    console.log("PUT /api/users/:id hit!");
    console.log("Params:", req.params);
    console.log("Body:", req.body);
    try {
        const { name, email, age } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { name, email, age },
            { new: true }
        );
        if (!updatedUser)
            return res.status(404).json({ message: "User not found" });
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(400).json({ message: "Error updating user", error });
    }
};

// DELETE
export const deleteUser = async (req: Request, res: Response) => {
    console.log("DELETE /api/users/:id hit!");
    console.log("Params:", req.params);
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser)
            return res.status(404).json({ message: "User not found" });
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: "Error deleting user", error });
    }
};
