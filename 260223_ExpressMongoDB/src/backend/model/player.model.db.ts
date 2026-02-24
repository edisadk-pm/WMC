import mongoose, { Schema, Document } from "mongoose";

export interface IPlayer extends Document {
    name: string;
    position: string;
    team: string;
    goals: number;
    age: number;
}